using RealEstate.Domain.Entities;

namespace RealEstate.Application.Interfaces;

public interface IOwnerRepository
{
    Task<Owner?> GetOwnerByIdAsync(string id);
    Task<List<Owner>> GetAllOwnersAsync();
    Task<Owner> CreateOwnerAsync(Owner owner);
    Task<Owner> UpdateOwnerAsync(Owner owner);
    Task<bool> DeleteOwnerAsync(string id);
    Task<bool> OwnerExistsAsync(string id);
} 