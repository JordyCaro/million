using MongoDB.Driver;
using MongoDB.Bson;
using RealEstate.Application.DTOs;
using RealEstate.Application.Interfaces;
using RealEstate.Domain.Entities;
using RealEstate.Infrastructure.Data;

namespace RealEstate.Infrastructure.Repositories;

public class PropertyRepository : IPropertyRepository
{
    private readonly MongoDbContext _context;

    public PropertyRepository(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<PaginatedResultDto<PropertyDto>> GetPropertiesAsync(PropertyFilterDto filter)
    {
        var filterBuilder = Builders<Property>.Filter;
        var filterDefinition = filterBuilder.Empty;

        // Apply filters
        if (!string.IsNullOrWhiteSpace(filter.Name))
        {
            filterDefinition &= filterBuilder.Regex(x => x.Name, new MongoDB.Bson.BsonRegularExpression(filter.Name, "i"));
        }

        if (!string.IsNullOrWhiteSpace(filter.Address))
        {
            filterDefinition &= filterBuilder.Regex(x => x.Address, new MongoDB.Bson.BsonRegularExpression(filter.Address, "i"));
        }

        if (filter.MinPrice.HasValue)
        {
            filterDefinition &= filterBuilder.Gte(x => x.Price, filter.MinPrice.Value);
        }

        if (filter.MaxPrice.HasValue)
        {
            filterDefinition &= filterBuilder.Lte(x => x.Price, filter.MaxPrice.Value);
        }

        // Get total count
        var totalCount = await _context.Properties.CountDocumentsAsync(filterDefinition);

        // Apply pagination
        var skip = (filter.Page - 1) * filter.PageSize;
        var properties = await _context.Properties
            .Find(filterDefinition)
            .Sort(Builders<Property>.Sort.Descending(x => x.CreatedAt))
            .Skip(skip)
            .Limit(filter.PageSize)
            .ToListAsync();

        // Convert to DTOs with owner information
        var propertyDtos = new List<PropertyDto>();
        foreach (var property in properties)
        {
            var owner = await _context.Owners.Find(x => x.IdOwner == property.IdOwner).FirstOrDefaultAsync();
            var dto = new PropertyDto
            {
                IdProperty = property.IdProperty,
                IdOwner = property.IdOwner,
                Name = property.Name,
                Address = property.Address,
                Price = property.Price,
                Image = property.Image,
                CodeInternal = property.CodeInternal,
                Year = property.Year,
                CreatedAt = property.CreatedAt,
                UpdatedAt = property.UpdatedAt,
                OwnerName = owner?.Name ?? string.Empty,
                OwnerAddress = owner?.Address ?? string.Empty,
                OwnerPhoto = owner?.Photo ?? string.Empty
            };
            propertyDtos.Add(dto);
        }

        var totalPages = (int)Math.Ceiling((double)totalCount / filter.PageSize);

        return new PaginatedResultDto<PropertyDto>
        {
            Items = propertyDtos,
            TotalCount = (int)totalCount,
            Page = filter.Page,
            PageSize = filter.PageSize,
            TotalPages = totalPages,
            HasNextPage = filter.Page < totalPages,
            HasPreviousPage = filter.Page > 1
        };
    }

    public async Task<PropertyDto?> GetPropertyByIdAsync(string id)
    {
        var property = await _context.Properties.Find(x => x.IdProperty == id).FirstOrDefaultAsync();
        if (property == null) return null;

        var owner = await _context.Owners.Find(x => x.IdOwner == property.IdOwner).FirstOrDefaultAsync();
        
        return new PropertyDto
        {
            IdProperty = property.IdProperty,
            IdOwner = property.IdOwner,
            Name = property.Name,
            Address = property.Address,
            Price = property.Price,
            Image = property.Image,
            CodeInternal = property.CodeInternal,
            Year = property.Year,
            CreatedAt = property.CreatedAt,
            UpdatedAt = property.UpdatedAt,
            OwnerName = owner?.Name ?? string.Empty,
            OwnerAddress = owner?.Address ?? string.Empty,
            OwnerPhoto = owner?.Photo ?? string.Empty
        };
    }

    public async Task<PropertyDto?> GetPropertyByCodeInternalAsync(string codeInternal)
    {
        var property = await _context.Properties.Find(x => x.CodeInternal == codeInternal).FirstOrDefaultAsync();
        if (property == null) return null;

        var owner = await _context.Owners.Find(x => x.IdOwner == property.IdOwner).FirstOrDefaultAsync();
        
        return new PropertyDto
        {
            IdProperty = property.IdProperty,
            IdOwner = property.IdOwner,
            Name = property.Name,
            Address = property.Address,
            Price = property.Price,
            Image = property.Image,
            CodeInternal = property.CodeInternal,
            Year = property.Year,
            CreatedAt = property.CreatedAt,
            UpdatedAt = property.UpdatedAt,
            OwnerName = owner?.Name ?? string.Empty,
            OwnerAddress = owner?.Address ?? string.Empty,
            OwnerPhoto = owner?.Photo ?? string.Empty
        };
    }

    public async Task<IEnumerable<PropertyDto>> GetPropertiesByOwnerAsync(string ownerId)
    {
        var properties = await _context.Properties.Find(x => x.IdOwner == ownerId).ToListAsync();
        var owner = await _context.Owners.Find(x => x.IdOwner == ownerId).FirstOrDefaultAsync();

        return properties.Select(property => new PropertyDto
        {
            IdProperty = property.IdProperty,
            IdOwner = property.IdOwner,
            Name = property.Name,
            Address = property.Address,
            Price = property.Price,
            Image = property.Image,
            CodeInternal = property.CodeInternal,
            Year = property.Year,
            CreatedAt = property.CreatedAt,
            UpdatedAt = property.UpdatedAt,
            OwnerName = owner?.Name ?? string.Empty,
            OwnerAddress = owner?.Address ?? string.Empty,
            OwnerPhoto = owner?.Photo ?? string.Empty
        });
    }

    public async Task<IEnumerable<object>> GetAvailableCitiesAsync()
    {
        var pipeline = new[]
        {
            new BsonDocument
            {
                ["$match"] = new BsonDocument
                {
                    ["Address"] = new BsonDocument
                    {
                        ["$ne"] = BsonNull.Value
                    }
                }
            },
            new BsonDocument
            {
                ["$addFields"] = new BsonDocument
                {
                    ["city"] = new BsonDocument
                    {
                        ["$arrayElemAt"] = new BsonArray
                        {
                            new BsonDocument
                            {
                                ["$split"] = new BsonArray { "$Address", ", " }
                            },
                            1
                        }
                    }
                }
            },
            new BsonDocument
            {
                ["$match"] = new BsonDocument
                {
                    ["city"] = new BsonDocument
                    {
                        ["$ne"] = BsonNull.Value
                    }
                }
            },
            new BsonDocument
            {
                ["$group"] = new BsonDocument
                {
                    ["_id"] = "$city",
                    ["count"] = new BsonDocument
                    {
                        ["$sum"] = 1
                    }
                }
            },
            new BsonDocument
            {
                ["$project"] = new BsonDocument
                {
                    ["city"] = "$_id",
                    ["count"] = 1,
                    ["_id"] = 0
                }
            },
            new BsonDocument
            {
                ["$sort"] = new BsonDocument
                {
                    ["count"] = -1
                }
            }
        };

        var result = await _context.Properties.Aggregate<BsonDocument>(pipeline).ToListAsync();
        
        return result.Select(doc => new
        {
            city = doc["city"].AsString,
            count = doc["count"].AsInt32
        });
    }

    public async Task<object> GetPriceRangesAsync()
    {
        var allProperties = await _context.Properties.Find(_ => true).ToListAsync();
        
        if (!allProperties.Any())
        {
            return new
            {
                minPrice = 0,
                maxPrice = 0,
                avgPrice = 0,
                totalProperties = 0,
                ranges = new object[0]
            };
        }

        var prices = allProperties.Select(p => p.Price).ToList();
        var minPrice = prices.Min();
        var maxPrice = prices.Max();
        var avgPrice = prices.Average();
        var totalProperties = prices.Count;

        var rangeDefinitions = new[]
        {
            new { min = 0m, max = 100000m, label = "Under $100K" },
            new { min = 100000m, max = 250000m, label = "$100K - $250K" },
            new { min = 250000m, max = 500000m, label = "$250K - $500K" },
            new { min = 500000m, max = 1000000m, label = "$500K - $1M" },
            new { min = 1000000m, max = decimal.MaxValue, label = "Over $1M" }
        };

        var ranges = rangeDefinitions.Select(range => new
        {
            label = range.label,
            min = range.min,
            max = range.max,
            count = prices.Count(p => p >= range.min && p < range.max)
        }).ToArray();

        return new
        {
            minPrice,
            maxPrice,
            avgPrice,
            totalProperties,
            ranges
        };
    }

    public async Task<Property> CreatePropertyAsync(Property property)
    {
        property.CreatedAt = DateTime.UtcNow;
        property.UpdatedAt = DateTime.UtcNow;
        await _context.Properties.InsertOneAsync(property);
        return property;
    }

    public async Task<Property> UpdatePropertyAsync(Property property)
    {
        property.UpdatedAt = DateTime.UtcNow;
        await _context.Properties.ReplaceOneAsync(x => x.IdProperty == property.IdProperty, property);
        return property;
    }

    public async Task<bool> DeletePropertyAsync(string id)
    {
        var result = await _context.Properties.DeleteOneAsync(x => x.IdProperty == id);
        return result.DeletedCount > 0;
    }

    public async Task<bool> PropertyExistsAsync(string id)
    {
        return await _context.Properties.Find(x => x.IdProperty == id).AnyAsync();
    }
} 