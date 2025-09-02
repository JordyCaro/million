// Sample Property Traces Data
// This script creates sample property transaction history records for the real estate application

db = db.getSiblingDB('realestate');

// Clear existing property traces
db.propertyTraces.deleteMany({});

// Get property IDs from previous script
const propertyIds = db.propertyIds;

// Insert sample property traces
const propertyTraces = [
  {
    _id: ObjectId(),
    idProperty: propertyIds.modernDowntown,
    dateSale: new Date("2023-01-15"),
    name: "Modern Downtown Apartment - Initial Sale",
    value: 850000,
    tax: 42500,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.luxuryBeach,
    dateSale: new Date("2023-02-20"),
    name: "Luxury Beach House - Premium Sale",
    value: 2500000,
    tax: 125000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.historicTownhouse,
    dateSale: new Date("2023-03-10"),
    name: "Historic Townhouse - Heritage Sale",
    value: 1200000,
    tax: 60000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.waterfrontCondo,
    dateSale: new Date("2023-04-05"),
    name: "Waterfront Condo - Ocean View Sale",
    value: 950000,
    tax: 47500,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.mountainVilla,
    dateSale: new Date("2023-05-12"),
    name: "Mountain View Villa - Scenic Sale",
    value: 1800000,
    tax: 90000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.cozyStudio,
    dateSale: new Date("2023-06-18"),
    name: "Cozy Studio Apartment - Urban Sale",
    value: 450000,
    tax: 22500,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.modernLoft,
    dateSale: new Date("2023-07-25"),
    name: "Modern Loft Space - Contemporary Sale",
    value: 1200000,
    tax: 60000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.suburbanHome,
    dateSale: new Date("2023-08-30"),
    name: "Suburban Family Home - Family Sale",
    value: 750000,
    tax: 37500,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.artDecoPenthouse,
    dateSale: new Date("2023-09-14"),
    name: "Art Deco Penthouse - Luxury Sale",
    value: 3200000,
    tax: 160000,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.techHubOffice,
    dateSale: new Date("2023-10-22"),
    name: "Tech Hub Office Space - Commercial Sale",
    value: 1500000,
    tax: 75000,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Insert property traces
propertyTraces.forEach(trace => {
  db.propertyTraces.insertOne(trace);
});

print(`Inserted ${propertyTraces.length} property traces`);

// Create indexes for better performance
db.properties.createIndex({ "name": 1 });
db.properties.createIndex({ "address": 1 });
db.properties.createIndex({ "price": 1 });
db.properties.createIndex({ "codeInternal": 1 }, { unique: true });
db.properties.createIndex({ "idOwner": 1 });

db.owners.createIndex({ "name": 1 });
db.owners.createIndex({ "address": 1 });

db.propertyImages.createIndex({ "idProperty": 1 });
db.propertyImages.createIndex({ "enabled": 1 });

db.propertyTraces.createIndex({ "idProperty": 1 });
db.propertyTraces.createIndex({ "dateSale": 1 });

print("Database indexes created for optimal performance"); 