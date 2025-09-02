using NUnit.Framework;
using Moq;
using RealEstate.Application.DTOs;
using RealEstate.Application.Interfaces;
using RealEstate.Application.Services;

namespace RealEstate.Tests;

[TestFixture]
public class PropertyServiceTests
{
    private Mock<IPropertyRepository> _mockPropertyRepository;
    private Mock<IOwnerRepository> _mockOwnerRepository;
    private PropertyService _propertyService;

    [SetUp]
    public void Setup()
    {
        _mockPropertyRepository = new Mock<IPropertyRepository>();
        _mockOwnerRepository = new Mock<IOwnerRepository>();
        _propertyService = new PropertyService(_mockPropertyRepository.Object, _mockOwnerRepository.Object);
    }

    [Test]
    public async Task GetPropertiesAsync_ShouldReturnPaginatedResult()
    {
        // Arrange
        var filter = new PropertyFilterDto
        {
            Name = "Test Property",
            Page = 1,
            PageSize = 10
        };

        var expectedResult = new PaginatedResultDto<PropertyDto>
        {
            Items = new List<PropertyDto>
            {
                new PropertyDto
                {
                    IdProperty = "1",
                    Name = "Test Property",
                    Address = "Test Address",
                    Price = 100000
                }
            },
            TotalCount = 1,
            Page = 1,
            PageSize = 10,
            TotalPages = 1,
            HasNextPage = false,
            HasPreviousPage = false
        };

        _mockPropertyRepository.Setup(x => x.GetPropertiesAsync(filter))
            .ReturnsAsync(expectedResult);

        // Act
        var result = await _propertyService.GetPropertiesAsync(filter);

        // Assert
        NUnit.Framework.Assert.That(result, Is.Not.Null);
        NUnit.Framework.Assert.That(result.Items, Has.Count.EqualTo(1));
        NUnit.Framework.Assert.That(result.TotalCount, Is.EqualTo(1));
        _mockPropertyRepository.Verify(x => x.GetPropertiesAsync(filter), Times.Once);
    }

    [Test]
    public async Task GetPropertyByIdAsync_ShouldReturnProperty()
    {
        // Arrange
        var propertyId = "1";
        var expectedProperty = new PropertyDto
        {
            IdProperty = propertyId,
            Name = "Test Property",
            Address = "Test Address",
            Price = 100000
        };

        _mockPropertyRepository.Setup(x => x.GetPropertyByIdAsync(propertyId))
            .ReturnsAsync(expectedProperty);

        // Act
        var result = await _propertyService.GetPropertyByIdAsync(propertyId);

        // Assert
        NUnit.Framework.Assert.That(result, Is.Not.Null);
        NUnit.Framework.Assert.That(result.IdProperty, Is.EqualTo(propertyId));
        _mockPropertyRepository.Verify(x => x.GetPropertyByIdAsync(propertyId), Times.Once);
    }

    [Test]
    public async Task GetPropertyByIdAsync_ShouldReturnNull_WhenPropertyNotFound()
    {
        // Arrange
        var propertyId = "999";
        _mockPropertyRepository.Setup(x => x.GetPropertyByIdAsync(propertyId))
            .ReturnsAsync((PropertyDto?)null);

        // Act
        var result = await _propertyService.GetPropertyByIdAsync(propertyId);

        // Assert
        NUnit.Framework.Assert.That(result, Is.Null);
        _mockPropertyRepository.Verify(x => x.GetPropertyByIdAsync(propertyId), Times.Once);
    }
} 