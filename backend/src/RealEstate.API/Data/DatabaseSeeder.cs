using MongoDB.Driver;
using RealEstate.Domain.Entities;
using RealEstate.Infrastructure.Data;

namespace RealEstate.API.Data;

public class DatabaseSeeder
{
    private readonly IMongoDatabase _database;
    private readonly IMongoCollection<Owner> _ownersCollection;
    private readonly IMongoCollection<Property> _propertiesCollection;

    public DatabaseSeeder(MongoDbContext context)
    {
        _database = context.Database;
        _ownersCollection = context.Owners;
        _propertiesCollection = context.Properties;
    }

    public async Task SeedAsync()
    {
        // Check if data already exists
        var ownersCount = await _ownersCollection.CountDocumentsAsync(FilterDefinition<Owner>.Empty);
        var propertiesCount = await _propertiesCollection.CountDocumentsAsync(FilterDefinition<Property>.Empty);

        if (ownersCount > 0 && propertiesCount > 0)
        {
            Console.WriteLine("Database already contains data. Skipping seeding.");
            return;
        }

        Console.WriteLine("Seeding database with sample data...");

        // Clear existing data
        await _ownersCollection.DeleteManyAsync(FilterDefinition<Owner>.Empty);
        await _propertiesCollection.DeleteManyAsync(FilterDefinition<Property>.Empty);

        // Seed owners
        var owners = await SeedOwnersAsync();
        
        // Seed properties
        await SeedPropertiesAsync(owners);

        Console.WriteLine("Database seeding completed successfully!");
    }

    private async Task<List<Owner>> SeedOwnersAsync()
    {
        var owners = new List<Owner>
        {
            new Owner
            {
                Name = "John Smith",
                Address = "123 Main Street, New York, NY 10001",
                Photo = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                Birthday = new DateTime(1985, 3, 15),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Owner
            {
                Name = "Sarah Johnson",
                Address = "456 Oak Avenue, Los Angeles, CA 90210",
                Photo = "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
                Birthday = new DateTime(1990, 7, 22),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Owner
            {
                Name = "Michael Brown",
                Address = "789 Pine Road, Chicago, IL 60601",
                Photo = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                Birthday = new DateTime(1978, 11, 8),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Owner
            {
                Name = "Emily Davis",
                Address = "321 Elm Street, Miami, FL 33101",
                Photo = "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
                Birthday = new DateTime(1992, 4, 12),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Owner
            {
                Name = "David Wilson",
                Address = "654 Maple Drive, Seattle, WA 98101",
                Photo = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
                Birthday = new DateTime(1983, 9, 30),
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            }
        };

        await _ownersCollection.InsertManyAsync(owners);
        Console.WriteLine($"✓ Inserted {owners.Count} owners");

        return owners;
    }

    private async Task SeedPropertiesAsync(List<Owner> owners)
    {
        var properties = new List<Property>
        {
            new Property
            {
                IdOwner = owners[0].Id,
                Name = "Modern Downtown Apartment",
                Address = "1500 Broadway, New York, NY 10036",
                Price = 850000,
                CodeInternal = "NYC001",
                Year = 2020,
                Image = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[1].Id,
                Name = "Luxury Beach House",
                Address = "123 Ocean Drive, Miami Beach, FL 33139",
                Price = 3200000,
                CodeInternal = "MIA001",
                Year = 2019,
                Image = "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[2].Id,
                Name = "Cozy Suburban Home",
                Address = "456 Maple Street, Chicago, IL 60601",
                Price = 650000,
                CodeInternal = "CHI001",
                Year = 2018,
                Image = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[3].Id,
                Name = "Contemporary Loft",
                Address = "789 Industrial Ave, Los Angeles, CA 90012",
                Price = 1200000,
                CodeInternal = "LA001",
                Year = 2021,
                Image = "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[4].Id,
                Name = "Mountain View Condo",
                Address = "321 Summit Road, Seattle, WA 98101",
                Price = 750000,
                CodeInternal = "SEA001",
                Year = 2017,
                Image = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[0].Id,
                Name = "Historic Townhouse",
                Address = "555 Heritage Lane, Boston, MA 02108",
                Price = 1800000,
                CodeInternal = "BOS001",
                Year = 2015,
                Image = "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[1].Id,
                Name = "Modern Office Space",
                Address = "100 Business Plaza, San Francisco, CA 94105",
                Price = 2500000,
                CodeInternal = "SF001",
                Year = 2022,
                Image = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[2].Id,
                Name = "Family Ranch House",
                Address = "777 Country Road, Austin, TX 78701",
                Price = 950000,
                CodeInternal = "AUS001",
                Year = 2016,
                Image = "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[3].Id,
                Name = "Urban Studio Apartment",
                Address = "200 City Center, Portland, OR 97201",
                Price = 450000,
                CodeInternal = "PDX001",
                Year = 2020,
                Image = "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            },
            new Property
            {
                IdOwner = owners[4].Id,
                Name = "Luxury Penthouse",
                Address = "888 Sky Tower, Las Vegas, NV 89101",
                Price = 2800000,
                CodeInternal = "LV001",
                Year = 2023,
                Image = "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            }
        };

        await _propertiesCollection.InsertManyAsync(properties);
        Console.WriteLine($"✓ Inserted {properties.Count} properties");
    }
} 