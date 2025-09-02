using Microsoft.AspNetCore.Mvc;
using RealEstate.Infrastructure.Data;
using RealEstate.Domain.Entities;
using MongoDB.Driver;

namespace RealEstate.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    private readonly MongoDbContext _context;

    public HealthController(MongoDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        try
        {
            // Check database connection
            await _context.Database.RunCommandAsync((Command<object>)"{ping:1}");

            // Get collection counts
            var ownersCount = await _context.Owners.CountDocumentsAsync(FilterDefinition<Owner>.Empty);
            var propertiesCount = await _context.Properties.CountDocumentsAsync(FilterDefinition<Property>.Empty);

            return Ok(new
            {
                status = "healthy",
                database = "connected",
                collections = new
                {
                    owners = ownersCount,
                    properties = propertiesCount
                },
                timestamp = DateTime.UtcNow
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                status = "unhealthy",
                error = ex.Message,
                timestamp = DateTime.UtcNow
            });
        }
    }
} 