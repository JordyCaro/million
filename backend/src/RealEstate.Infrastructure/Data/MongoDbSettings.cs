namespace RealEstate.Infrastructure.Data;

public class MongoDbSettings
{
    public string ConnectionString { get; set; } = string.Empty;
    public string DatabaseName { get; set; } = string.Empty;
    public string PropertiesCollectionName { get; set; } = "properties";
    public string OwnersCollectionName { get; set; } = "owners";
    public string PropertyImagesCollectionName { get; set; } = "propertyImages";
    public string PropertyTracesCollectionName { get; set; } = "propertyTraces";
} 