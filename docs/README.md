# 📚 Real Estate Project Documentation

This directory contains documentation and setup scripts for the Real Estate fullstack application.

## 🗄️ Database Setup

### MongoDB Configuration

The application uses MongoDB as the primary database with the following collections:

- **properties**: Property information and details
- **owners**: Property owner information
- **propertyImages**: Property image metadata
- **propertyTraces**: Property transaction history

### Database Schema

#### Properties Collection
```json
{
  "_id": "ObjectId",
  "idOwner": "ObjectId",
  "name": "string",
  "address": "string",
  "price": "decimal",
  "codeInternal": "string",
  "year": "int",
  "image": "string",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

#### Owners Collection
```json
{
  "_id": "ObjectId",
  "name": "string",
  "address": "string",
  "photo": "string",
  "birthday": "DateTime",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

#### PropertyImages Collection
```json
{
  "_id": "ObjectId",
  "idProperty": "ObjectId",
  "file": "string",
  "enabled": "boolean",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

#### PropertyTraces Collection
```json
{
  "_id": "ObjectId",
  "idProperty": "ObjectId",
  "dateSale": "DateTime",
  "name": "string",
  "value": "decimal",
  "tax": "decimal",
  "createdAt": "DateTime",
  "updatedAt": "DateTime"
}
```

## 🚀 Initial Setup

### 1. Database Initialization

The database will be automatically initialized when running with Docker Compose. Sample data will be loaded from the `docs/db/init/` directory.

### 2. Manual Database Setup

If you need to set up the database manually:

1. **Start MongoDB**
   ```bash
   docker run -d -p 27017:27017 --name mongodb mongo:7.0
   ```

2. **Load Sample Data**
   ```bash
   # Connect to MongoDB
   docker exec -it mongodb mongosh
   
   # Switch to database
   use realestate_db
   
   # Load sample data (see sample-data.js)
   load("sample-data.js")
   ```

### 3. Sample Data

Sample data is provided in the following files:
- `docs/db/init/01-owners.js` - Sample owner data
- `docs/db/init/02-properties.js` - Sample property data
- `docs/db/init/03-property-images.js` - Sample property images
- `docs/db/init/04-property-traces.js` - Sample transaction history

## 🔧 Database Operations

### Creating Indexes

For optimal performance, create the following indexes:

```javascript
// Properties collection indexes
db.properties.createIndex({ "name": 1 });
db.properties.createIndex({ "address": 1 });
db.properties.createIndex({ "price": 1 });
db.properties.createIndex({ "codeInternal": 1 }, { unique: true });
db.properties.createIndex({ "idOwner": 1 });

// Owners collection indexes
db.owners.createIndex({ "name": 1 });
db.owners.createIndex({ "address": 1 });

// PropertyImages collection indexes
db.propertyImages.createIndex({ "idProperty": 1 });
db.propertyImages.createIndex({ "enabled": 1 });

// PropertyTraces collection indexes
db.propertyTraces.createIndex({ "idProperty": 1 });
db.propertyTraces.createIndex({ "dateSale": 1 });
```

### Backup and Restore

#### Create Backup
```bash
docker exec mongodb mongodump --db realestate_db --out /backup
docker cp mongodb:/backup ./backup
```

#### Restore Backup
```bash
docker cp ./backup mongodb:/backup
docker exec mongodb mongorestore --db realestate_db /backup/realestate_db
```

## 📊 Database Queries

### Common Queries

#### Get Properties with Owner Information
```javascript
db.properties.aggregate([
  {
    $lookup: {
      from: "owners",
      localField: "idOwner",
      foreignField: "_id",
      as: "owner"
    }
  },
  {
    $unwind: "$owner"
  }
]);
```

#### Search Properties by Name
```javascript
db.properties.find({
  name: { $regex: "house", $options: "i" }
});
```

#### Filter Properties by Price Range
```javascript
db.properties.find({
  price: { $gte: 100000, $lte: 500000 }
});
```

#### Get Properties with Images
```javascript
db.properties.aggregate([
  {
    $lookup: {
      from: "propertyImages",
      localField: "_id",
      foreignField: "idProperty",
      as: "images"
    }
  },
  {
    $match: {
      "images.enabled": true
    }
  }
]);
```

## 🔍 Performance Optimization

### Query Optimization

1. **Use Indexes**: Ensure proper indexes are created for frequently queried fields
2. **Limit Results**: Always use pagination for large datasets
3. **Projection**: Only select required fields using projection
4. **Aggregation Pipeline**: Use aggregation for complex queries

### Connection Management

1. **Connection Pooling**: Configure appropriate connection pool size
2. **Connection Timeout**: Set reasonable connection timeouts
3. **Read Preferences**: Use read preferences for read operations

## 🛠️ Development Tools

### MongoDB Compass

For GUI-based database management, use MongoDB Compass:

1. Download from: https://www.mongodb.com/try/download/compass
2. Connect to: `mongodb://localhost:27017`
3. Navigate to `realestate_db` database

### MongoDB Shell

For command-line operations:

```bash
# Connect to MongoDB
docker exec -it mongodb mongosh

# List databases
show dbs

# Use database
use realestate_db

# List collections
show collections

# Query data
db.properties.find().limit(5)
```

## 📈 Monitoring

### Database Metrics

Monitor the following metrics:

- **Connection Count**: Active database connections
- **Query Performance**: Slow query analysis
- **Index Usage**: Index hit ratios
- **Storage**: Database size and growth

### Logs

Access MongoDB logs:

```bash
docker logs mongodb
```

## 🔒 Security

### Database Security

1. **Authentication**: Enable MongoDB authentication in production
2. **Network Security**: Restrict network access to MongoDB
3. **Data Encryption**: Enable encryption at rest
4. **Backup Security**: Secure backup storage

### Environment Variables

Configure database security through environment variables:

```env
MONGODB_CONNECTION_STRING=mongodb://username:password@localhost:27017/realestate_db?authSource=admin
MONGODB_DATABASE_NAME=realestate_db
```

## 📞 Support

For database-related questions or issues, contact:
- crios@millionluxury.com
- amorau@millionluxury.com 