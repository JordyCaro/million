// Sample Owners Data
// This script creates sample owner records for the real estate application

db = db.getSiblingDB('realestate');

// Clear existing owners
db.owners.deleteMany({});

// Insert sample owners
const owners = [
  {
    _id: ObjectId(),
    name: "John Smith",
    address: "123 Main Street, New York, NY 10001",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    birthday: new Date("1985-03-15"),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Sarah Johnson",
    address: "456 Oak Avenue, Los Angeles, CA 90210",
    photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    birthday: new Date("1990-07-22"),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Michael Brown",
    address: "789 Pine Road, Chicago, IL 60601",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    birthday: new Date("1978-11-08"),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "Emily Davis",
    address: "321 Elm Street, Miami, FL 33101",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    birthday: new Date("1992-04-12"),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: ObjectId(),
    name: "David Wilson",
    address: "654 Maple Drive, Seattle, WA 98101",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    birthday: new Date("1983-09-30"),
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Insert owners and store their IDs for reference
const ownerIds = [];
owners.forEach(owner => {
  const result = db.owners.insertOne(owner);
  ownerIds.push(result.insertedId);
});

print(`Inserted ${owners.length} owners`);

print("Owner IDs stored for reference in other scripts"); 