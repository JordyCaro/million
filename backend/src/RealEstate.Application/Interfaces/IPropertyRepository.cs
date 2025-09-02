using RealEstate.Application.DTOs;
using RealEstate.Domain.Entities;

namespace RealEstate.Application.Interfaces;

public interface IPropertyRepository
{
    Task<PaginatedResultDto<PropertyDto>> GetPropertiesAsync(PropertyFilterDto filter);
    Task<PropertyDto?> GetPropertyByIdAsync(string id);
    Task<PropertyDto?> GetPropertyByCodeInternalAsync(string codeInternal);
    Task<IEnumerable<PropertyDto>> GetPropertiesByOwnerAsync(string ownerId);
    Task<IEnumerable<object>> GetAvailableCitiesAsync();
    Task<object> GetPriceRangesAsync();
} 