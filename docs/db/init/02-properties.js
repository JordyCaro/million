// Sample Properties Data
// This script creates sample property records for the real estate application

db = db.getSiblingDB('realestate');

// Clear existing properties
db.properties.deleteMany({});

// Get owner IDs from owners collection
const owners = db.owners.find({}).toArray();

if (owners.length === 0) {
  print("ERROR: No owners found. Please run 01-owners.js first.");
  quit(1);
}

const ownerIds = {
  johnSmith: owners[0]._id,
  sarahJohnson: owners[1]._id,
  michaelBrown: owners[2]._id,
  emilyDavis: owners[3]._id,
  davidWilson: owners[4]._id
};

// Insert sample properties
const properties = [
  {
    _id: ObjectId(),
    idOwner: ownerIds.johnSmith,
    name: "Modern Downtown Apartment",
    address: "1500 Broadway, New York, NY 10036",
    price: 850000,
    codeInternal: "NYC001",
    year: 2020,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.sarahJohnson,
    name: "Luxury Beach House",
    address: "123 Ocean Drive, Miami Beach, FL 33139",
    price: 3200000,
    codeInternal: "MIA001",
    year: 2019,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.michaelBrown,
    name: "Cozy Suburban Home",
    address: "456 Maple Street, Chicago, IL 60601",
    price: 650000,
    codeInternal: "CHI001",
    year: 2018,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.emilyDavis,
    name: "Contemporary Loft",
    address: "789 Industrial Ave, Los Angeles, CA 90012",
    price: 1200000,
    codeInternal: "LA001",
    year: 2021,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.davidWilson,
    name: "Mountain View Condo",
    address: "321 Summit Road, Seattle, WA 98101",
    price: 750000,
    codeInternal: "SEA001",
    year: 2017,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.johnSmith,
    name: "Historic Townhouse",
    address: "555 Heritage Lane, Boston, MA 02108",
    price: 1800000,
    codeInternal: "BOS001",
    year: 2015,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.sarahJohnson,
    name: "Modern Office Space",
    address: "100 Business Plaza, San Francisco, CA 94105",
    price: 2500000,
    codeInternal: "SF001",
    year: 2022,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.michaelBrown,
    name: "Family Ranch House",
    address: "777 Country Road, Austin, TX 78701",
    price: 950000,
    codeInternal: "AUS001",
    year: 2016,
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.emilyDavis,
    name: "Urban Studio Apartment",
    address: "200 City Center, Portland, OR 97201",
    price: 450000,
    codeInternal: "PDX001",
    year: 2020,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    idOwner: ownerIds.davidWilson,
    name: "Luxury Penthouse",
    address: "888 Sky Tower, Las Vegas, NV 89101",
    price: 2800000,
    codeInternal: "LV001",
    year: 2023,
    image: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Insert properties
const result = db.properties.insertMany(properties);

print(`Inserted ${result.insertedIds.length} properties`);

// Store property IDs for reference in other scripts
const propertyIds = {};
properties.forEach((property, index) => {
  propertyIds[`property${index + 1}`] = property._id;
});

print("Created indexes for properties collection");
print("Property IDs stored for reference in other scripts"); 