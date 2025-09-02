using RealEstate.Application.DTOs;
using RealEstate.Application.Interfaces;

namespace RealEstate.Application.Services;

public class PropertyService : IPropertyService
{
    private readonly IPropertyRepository _propertyRepository;
    private readonly IOwnerRepository _ownerRepository;

    public PropertyService(IPropertyRepository propertyRepository, IOwnerRepository ownerRepository)
    {
        _propertyRepository = propertyRepository;
        _ownerRepository = ownerRepository;
    }

    public async Task<PaginatedResultDto<PropertyDto>> GetPropertiesAsync(PropertyFilterDto filter)
    {
        return await _propertyRepository.GetPropertiesAsync(filter);
    }

    public async Task<PropertyDto?> GetPropertyByIdAsync(string id)
    {
        return await _propertyRepository.GetPropertyByIdAsync(id);
    }

    public async Task<PropertyDto?> GetPropertyByCodeInternalAsync(string codeInternal)
    {
        return await _propertyRepository.GetPropertyByCodeInternalAsync(codeInternal);
    }

    public async Task<IEnumerable<PropertyDto>> GetPropertiesByOwnerAsync(string ownerId)
    {
        return await _propertyRepository.GetPropertiesByOwnerAsync(ownerId);
    }

    public async Task<object> GetAvailableCitiesAsync()
    {
        var cities = await _propertyRepository.GetAvailableCitiesAsync();
        return new { cities };
    }

    public async Task<object> GetPriceRangesAsync()
    {
        var priceStats = await _propertyRepository.GetPriceRangesAsync();
        return new { priceRanges = priceStats };
    }
} 