// Sample Property Images Data
// This script creates sample property image records for the real estate application

db = db.getSiblingDB('realestate');

// Clear existing property images
db.propertyImages.deleteMany({});

// Get property IDs from previous script
const propertyIds = db.propertyIds;

// Insert sample property images
const propertyImages = [
  {
    _id: ObjectId(),
    idProperty: propertyIds.modernDowntown,
    file: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.modernDowntown,
    file: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.luxuryBeach,
    file: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.luxuryBeach,
    file: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.historicTownhouse,
    file: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.waterfrontCondo,
    file: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.mountainVilla,
    file: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.cozyStudio,
    file: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.modernLoft,
    file: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.suburbanHome,
    file: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.artDecoPenthouse,
    file: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idProperty: propertyIds.techHubOffice,
    file: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    enabled: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Insert property images
propertyImages.forEach(image => {
  db.propertyImages.insertOne(image);
});

print(`Inserted ${propertyImages.length} property images`); 