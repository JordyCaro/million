// Database Initialization Script
// This script sets up the complete database from scratch
// Run this script first to initialize the database

print("========================================");
print("Million Properties - Database Initialization");
print("========================================");

// Switch to the realestate database
db = db.getSiblingDB('realestate');

print("1. Dropping existing database...");
db.dropDatabase();

print("2. Creating database collections...");

// Create collections with validation
db.createCollection("owners", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "address"],
      properties: {
        name: {
          bsonType: "string",
          description: "Owner name - required"
        },
        address: {
          bsonType: "string",
          description: "Owner address - required"
        },
        photo: {
          bsonType: "string",
          description: "Owner photo URL"
        },
        birthday: {
          bsonType: "date",
          description: "Owner birthday"
        }
      }
    }
  }
});

db.createCollection("properties", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["idOwner", "name", "address", "price", "codeInternal"],
      properties: {
        idOwner: {
          bsonType: "objectId",
          description: "Owner ID - required"
        },
        name: {
          bsonType: "string",
          description: "Property name - required"
        },
        address: {
          bsonType: "string",
          description: "Property address - required"
        },
        price: {
          bsonType: "number",
          minimum: 0,
          description: "Property price - required, must be positive"
        },
        codeInternal: {
          bsonType: "string",
          description: "Internal property code - required"
        },
        year: {
          bsonType: "int",
          minimum: 1900,
          maximum: 2030,
          description: "Property year"
        },
        image: {
          bsonType: "string",
          description: "Property image URL"
        }
      }
    }
  }
});

db.createCollection("propertyImages");
db.createCollection("propertyTraces");

print("3. Creating indexes...");

// Create indexes for better performance
db.properties.createIndex({ "name": "text", "address": "text" });
db.properties.createIndex({ "price": 1 });
db.properties.createIndex({ "idOwner": 1 });
db.properties.createIndex({ "codeInternal": 1 });
db.properties.createIndex({ "year": 1 });

db.owners.createIndex({ "name": 1 });
db.owners.createIndex({ "address": 1 });

print("4. Database initialization completed successfully!");
print("========================================");
print("Next steps:");
print("1. Run: mongosh realestate docs/db/init/01-owners.js");
print("2. Run: mongosh realestate docs/db/init/02-properties.js");
print("3. Run: mongosh realestate docs/db/init/03-property-images.js");
print("4. Run: mongosh realestate docs/db/init/04-property-traces.js");
print("========================================"); 