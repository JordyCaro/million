// Master Database Seeding Script
// This script runs all initialization scripts in the correct order
// Run this script to set up the complete database with sample data

print("========================================");
print("Million Properties - Complete Database Setup");
print("========================================");

// Switch to the realestate database
db = db.getSiblingDB('realestate');

print("1. Initializing database structure...");
load("docs/db/init/00-init-database.js");

print("2. Loading owners data...");
load("docs/db/init/01-owners.js");

print("3. Loading properties data...");
load("docs/db/init/02-properties.js");

print("4. Loading property images...");
load("docs/db/init/03-property-images.js");

print("5. Loading property traces...");
load("docs/db/init/04-property-traces.js");

print("========================================");
print("Database setup completed successfully!");
print("========================================");

// Verify the setup
print("Verifying database setup...");

const ownersCount = db.owners.countDocuments();
const propertiesCount = db.properties.countDocuments();
const imagesCount = db.propertyImages.countDocuments();
const tracesCount = db.propertyTraces.countDocuments();

print(`✓ Owners: ${ownersCount}`);
print(`✓ Properties: ${propertiesCount}`);
print(`✓ Property Images: ${imagesCount}`);
print(`✓ Property Traces: ${tracesCount}`);

if (ownersCount > 0 && propertiesCount > 0) {
  print("✅ Database is ready for use!");
  print("You can now start the backend and frontend applications.");
} else {
  print("❌ Database setup failed. Please check the logs above.");
}

print("========================================"); 