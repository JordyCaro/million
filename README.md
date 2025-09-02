# Million Properties - Real Estate Application

A modern real estate application built with .NET 8 backend and Next.js frontend, featuring property listings, advanced filters, and a beautiful dark theme interface.

## 🏠 Features

- **Property Listings**: Browse and search through real estate properties
- **Advanced Filters**: Filter by name, city, price range, and year
- **Dynamic Search**: Real-time city search with API integration
- **Price Ranges**: Smart price range suggestions based on available data
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Theme**: Modern dark interface for better user experience
- **Property Details**: Detailed view with owner information and property images

## 🛠️ Technologies

### Backend
- **.NET 8** - Modern web framework
- **C#** - Programming language
- **Clean Architecture** - Architectural pattern
- **MongoDB** - NoSQL database
- **NUnit** - Unit testing framework
- **Swagger/OpenAPI** - API documentation

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **Jest** - Testing framework

## 📋 Requirements

Before you begin, make sure you have the following installed:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Choose the "LTS" version

2. **.NET 8 SDK**
   - Download from: https://dotnet.microsoft.com/download
   - Choose ".NET 8.0"

3. **MongoDB Community Server**
   - Download from: https://www.mongodb.com/try/download/community
   - Choose the installer for your system

## 🚀 Installation & Setup

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd million
```

### Step 2: Install MongoDB
1. Run the MongoDB installer
2. Follow the installation wizard (use default settings)
3. MongoDB will be installed as a service and start automatically

### Step 3: Set Up the Database

**Option A: Automatic Seeding (Recommended)**
The backend will automatically seed the database with sample data when you start it for the first time.

**Option B: Manual Database Setup**
If you prefer to set up the database manually:

1. Open Command Prompt as Administrator
2. Navigate to the project folder
3. Run the complete database setup:
```bash
mongosh realestate docs/db/init/seed-database.js
```

**Option C: Step-by-step Setup**
For more control over the process:

1. Initialize database structure:
```bash
mongosh realestate docs/db/init/00-init-database.js
```

2. Load sample data:
```bash
mongosh realestate docs/db/init/01-owners.js
mongosh realestate docs/db/init/02-properties.js
mongosh realestate docs/db/init/03-property-images.js
mongosh realestate docs/db/init/04-property-traces.js
```

### Step 4: Set Up the Backend
1. Open Command Prompt
2. Navigate to the backend folder: `cd backend`
3. Install dependencies:
```bash
dotnet restore
```
4. Start the backend server:
```bash
dotnet run --project src/RealEstate.API
```
5. The backend will start on `http://localhost:5000`
6. Keep this window open

### Step 5: Set Up the Frontend
1. Open a new Command Prompt window
2. Navigate to the frontend folder: `cd frontend`
3. Install dependencies:
```bash
npm install
```
4. **Optional**: Create environment file for custom backend URL:
```bash
echo NEXT_PUBLIC_API_URL=http://localhost:5000 > .env.local
```
   > **Note**: This step is optional. The frontend will automatically detect the backend on port 5000.
5. Start the frontend server:
```bash
npm run dev
```
6. The frontend will start on `http://localhost:3000`
7. Keep this window open

### Step 6: Access the Application
1. Open your web browser
2. Go to: `http://localhost:3000`
3. You should see the Million Properties application with a dark theme

## 📁 Project Structure

```
million/
├── backend/                 # .NET 8 Backend
│   ├── src/
│   │   ├── RealEstate.API/     # Web API
│   │   ├── RealEstate.Application/  # Business Logic
│   │   ├── RealEstate.Domain/       # Domain Models
│   │   └── RealEstate.Infrastructure/ # Data Access
│   └── tests/               # Unit Tests
├── frontend/               # Next.js Frontend
│   ├── src/
│   │   ├── app/            # Pages and Layout
│   │   ├── components/     # React Components
│   │   ├── lib/            # Utilities and API
│   │   └── types/          # TypeScript Types
│   └── public/             # Static Assets
└── docs/                   # Documentation
    └── db/                 # Database Scripts
```

## 🔧 Configuration

### Backend Configuration
The backend automatically detects available ports. If port 5000 is busy, it will use the next available port.

### Frontend Configuration
The frontend automatically detects the backend URL. You can optionally customize it by creating a `.env.local` file with `NEXT_PUBLIC_API_URL=http://localhost:5000`.

## 🛠️ Development

### Running in Development Mode
- **Backend**: `dotnet run --project src/RealEstate.API` (in backend folder)
- **Frontend**: `npm run dev` (in frontend folder)

### Making Changes
- Frontend changes are automatically reflected in the browser
- Backend changes require restarting the server
- Database changes require re-running the initialization scripts

### Building for Production
- **Backend**: `dotnet build --configuration Release`
- **Frontend**: `npm run build`

## 🧪 Testing

### Backend Tests
```bash
cd backend
dotnet test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📝 API Endpoints

The backend provides the following endpoints:
- `GET /api/health` - Check application and database health
- `GET /api/properties` - List properties with filters
- `GET /api/properties/cities` - Get available cities
- `GET /api/properties/price-ranges` - Get price range statistics
- `GET /api/properties/{id}` - Get property by ID
- `GET /api/properties/code/{code}` - Get property by internal code

### Available Filters
- `name` - Filter by property name
- `city` - Filter by city
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `year` - Property year
- `page` - Page number
- `pageSize` - Items per page

## 🐛 Troubleshooting

### Common Issues

**"Port already in use" error:**
- The application will automatically find an available port
- Check the console output for the actual port being used
- The frontend will automatically detect the backend port, but you can override it with `.env.local` if needed

**"MongoDB connection failed":**
- Make sure MongoDB is running as a service
- Check Services (services.msc) for "MongoDB"
- Restart the MongoDB service if needed

**"Node modules not found":**
- Run `npm install` in the frontend folder
- Delete `node_modules` folder and run `npm install` again

**"Dotnet command not found":**
- Make sure .NET 8 SDK is installed
- Restart Command Prompt after installation
- Check installation with `dotnet --version`

### Getting Help
1. Check the console output for error messages
2. Ensure all prerequisites are installed correctly
3. Verify MongoDB is running
4. Check that both backend and frontend servers are running

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Note**: This application is designed to work across different operating systems. The installation steps above are optimized for the most common setup, but the application will work on other systems with appropriate package managers. 