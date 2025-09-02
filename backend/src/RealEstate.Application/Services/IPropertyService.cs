using RealEstate.Application.DTOs;

namespace RealEstate.Application.Services;

public interface IPropertyService
{
    Task<PaginatedResultDto<PropertyDto>> GetPropertiesAsync(PropertyFilterDto filter);
    Task<PropertyDto?> GetPropertyByIdAsync(string id);
    Task<PropertyDto?> GetPropertyByCodeInternalAsync(string codeInternal);
    Task<IEnumerable<PropertyDto>> GetPropertiesByOwnerAsync(string ownerId);
    Task<object> GetAvailableCitiesAsync();
    Task<object> GetPriceRangesAsync();
} 