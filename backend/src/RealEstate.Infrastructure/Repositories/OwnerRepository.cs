using MongoDB.Driver;
using RealEstate.Application.Interfaces;
using RealEstate.Domain.Entities;
using RealEstate.Infrastructure.Data;

namespace RealEstate.Infrastructure.Repositories;

public class OwnerRepository : IOwnerRepository
{
    private readonly MongoDbContext _context;

    public OwnerRepository(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<Owner?> GetOwnerByIdAsync(string id)
    {
        return await _context.Owners.Find(x => x.IdOwner == id).FirstOrDefaultAsync();
    }

    public async Task<List<Owner>> GetAllOwnersAsync()
    {
        return await _context.Owners.Find(_ => true).ToListAsync();
    }

    public async Task<Owner> CreateOwnerAsync(Owner owner)
    {
        owner.CreatedAt = DateTime.UtcNow;
        owner.UpdatedAt = DateTime.UtcNow;
        await _context.Owners.InsertOneAsync(owner);
        return owner;
    }

    public async Task<Owner> UpdateOwnerAsync(Owner owner)
    {
        owner.UpdatedAt = DateTime.UtcNow;
        await _context.Owners.ReplaceOneAsync(x => x.IdOwner == owner.IdOwner, owner);
        return owner;
    }

    public async Task<bool> DeleteOwnerAsync(string id)
    {
        var result = await _context.Owners.DeleteOneAsync(x => x.IdOwner == id);
        return result.DeletedCount > 0;
    }

    public async Task<bool> OwnerExistsAsync(string id)
    {
        return await _context.Owners.Find(x => x.IdOwner == id).AnyAsync();
    }
} 