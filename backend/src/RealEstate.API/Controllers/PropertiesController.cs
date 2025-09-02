using Microsoft.AspNetCore.Mvc;
using RealEstate.Application.DTOs;
using RealEstate.Application.Services;

namespace RealEstate.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PropertiesController : ControllerBase
{
    private readonly IPropertyService _propertyService;

    public PropertiesController(IPropertyService propertyService)
    {
        _propertyService = propertyService;
    }

    /// <summary>
    /// Get properties with optional filters
    /// </summary>
    /// <param name="name">Filter by property name</param>
    /// <param name="address">Filter by property address</param>
    /// <param name="minPrice">Minimum price filter</param>
    /// <param name="maxPrice">Maximum price filter</param>
    /// <param name="year">Minimum year built filter</param>
    /// <param name="page">Page number (default: 1)</param>
    /// <param name="pageSize">Page size (default: 10)</param>
    /// <returns>Paginated list of properties</returns>
    [HttpGet]
    public async Task<ActionResult<PaginatedResultDto<PropertyDto>>> GetProperties(
        [FromQuery] string? name,
        [FromQuery] string? address,
        [FromQuery] decimal? minPrice,
        [FromQuery] decimal? maxPrice,
        [FromQuery] int? year,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
    {
        try
        {
            var filter = new PropertyFilterDto
            {
                Name = name,
                Address = address,
                MinPrice = minPrice,
                MaxPrice = maxPrice,
                Year = year,
                Page = page,
                PageSize = pageSize
            };

            var result = await _propertyService.GetPropertiesAsync(filter);
            return Ok(result);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "An error occurred while retrieving properties", error = ex.Message });
        }
    }

    /// <summary>
    /// Get available cities for filtering
    /// </summary>
    /// <returns>List of cities with property counts</returns>
    [HttpGet("cities")]
    public async Task<ActionResult<object>> GetCities()
    {
        try
        {
            var cities = await _propertyService.GetAvailableCitiesAsync();
            return Ok(cities);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "An error occurred while retrieving cities", error = ex.Message });
        }
    }

    /// <summary>
    /// Get price ranges for filtering
    /// </summary>
    /// <returns>Price range statistics</returns>
    [HttpGet("price-ranges")]
    public async Task<ActionResult<object>> GetPriceRanges()
    {
        try
        {
            var priceRanges = await _propertyService.GetPriceRangesAsync();
            return Ok(priceRanges);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "An error occurred while retrieving price ranges", error = ex.Message });
        }
    }

    /// <summary>
    /// Get property by ID
    /// </summary>
    /// <param name="id">Property ID</param>
    /// <returns>Property details</returns>
    [HttpGet("{id}")]
    public async Task<ActionResult<PropertyDto>> GetPropertyById(string id)
    {
        try
        {
            var property = await _propertyService.GetPropertyByIdAsync(id);
            if (property == null)
            {
                return NotFound(new { message = "Property not found" });
            }

            return Ok(property);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "An error occurred while retrieving the property", error = ex.Message });
        }
    }

    /// <summary>
    /// Get property by internal code
    /// </summary>
    /// <param name="codeInternal">Internal code</param>
    /// <returns>Property details</returns>
    [HttpGet("code/{codeInternal}")]
    public async Task<ActionResult<PropertyDto>> GetPropertyByCodeInternal(string codeInternal)
    {
        try
        {
            var property = await _propertyService.GetPropertyByCodeInternalAsync(codeInternal);
            if (property == null)
            {
                return NotFound(new { message = "Property not found" });
            }

            return Ok(property);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "An error occurred while retrieving the property", error = ex.Message });
        }
    }

    /// <summary>
    /// Get properties by owner ID
    /// </summary>
    /// <param name="ownerId">Owner ID</param>
    /// <returns>List of properties owned by the specified owner</returns>
    [HttpGet("owner/{ownerId}")]
    public async Task<ActionResult<IEnumerable<PropertyDto>>> GetPropertiesByOwner(string ownerId)
    {
        try
        {
            var properties = await _propertyService.GetPropertiesByOwnerAsync(ownerId);
            return Ok(properties);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "An error occurred while retrieving properties", error = ex.Message });
        }
    }
} 