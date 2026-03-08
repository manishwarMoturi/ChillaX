# 🎓 Student Management System

A **production-ready full-stack MERN application** for managing student records with advanced features like real-time search, statistics dashboard, CSV export, and comprehensive API documentation. Built with modern web technologies and best practices.

![Node.js](https://img.shields.io/badge/Node.js-v14+-green)
![React](https://img.shields.io/badge/React-18.2-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-brightgreen)
![Express](https://img.shields.io/badge/Express-4.18-lightgrey)
![License](https://img.shields.io/badge/License-ISC-yellow)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [API Documentation](#-api-documentation)
- [Detailed Features](#-detailed-features)
- [Security](#-security)
- [Environment Configuration](#-environment-configuration)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## 🌟 Overview

The **Student Management System** is a comprehensive MERN stack application designed to streamline student record management for educational institutions. It provides an intuitive user interface for administrators to perform CRUD operations, search and filter students, view statistics, and export data—all backed by a robust RESTful API with enterprise-grade security.

### Key Highlights

- ✅ **Complete CRUD Operations** - Create, Read, Update, Delete student records
- 🔍 **Advanced Search & Filtering** - Real-time search with debouncing, department filtering
- 📊 **Statistics Dashboard** - Visual analytics and insights
- 📥 **CSV Export** - Download student data for reporting
- 🔒 **Enterprise Security** - Rate limiting, input validation, helmet protection
- 📖 **Interactive API Docs** - Swagger UI for API testing and exploration
- 🎨 **Modern UI/UX** - Responsive React interface with loading states and error handling
- ⚡ **Optimized Performance** - Database indexing, debounced search, pagination
- 🧪 **Automated Testing** - Comprehensive test suite included

---

## ✨ Features

### 🎯 Core Functionality

#### Student Management
- **Create Students** - Add new students with validation (name, roll number, department)
- **View Students** - Paginated table view with sorting options
- **Update Students** - Edit student information (extendable)
- **Delete Students** - Remove student records with confirmation
- **Unique Roll Numbers** - Automatic validation to prevent duplicates
- **Auto-Generated Roll Numbers** - Support for both manual and auto-generated roll numbers

#### Search & Filtering
- **Real-time Search** - Search by name or roll number with 500ms debouncing
- **Department Filter** - Filter students by department/branch
- **Multi-field Sorting** - Sort by name, roll number, department, or creation date
- **Combined Filters** - Use search, filter, and sort simultaneously
- **Case-insensitive Search** - Regex-based search for better UX

#### Data Management
- **Pagination** - Navigate through large datasets (configurable page size)
- **Statistics Dashboard** - View total students, department-wise breakdown
- **CSV Export** - Download complete student list as CSV file
- **Empty States** - Helpful messages when no data is available

### 🔧 Technical Features

#### Backend (Node.js/Express)
- **RESTful API** - Well-structured endpoints following REST principles
- **MongoDB Integration** - Mongoose ODM with schema validation
- **Error Handling** - Centralized error handling middleware
- **Input Validation** - Express-validator for request validation
- **Response Standardization** - Consistent JSON response format
- **Health Check** - Server status and database connectivity monitoring
- **Swagger Documentation** - Interactive API documentation at `/api-docs`
- **CORS Enabled** - Cross-origin requests supported
- **Environment Variables** - Configurable via `.env` file

#### Frontend (React + Vite)
- **Modern React** - Functional components with hooks
- **Reusable Components** - Modular component architecture
- **Custom Hooks** - `useDebounce` for search optimization
- **Service Layer** - Axios-based API abstraction
- **Loading States** - Visual feedback during operations
- **Error Handling** - User-friendly error messages
- **Success Notifications** - Confirmation messages for actions
- **Responsive Design** - Works on desktop and mobile devices
- **Empty State Handling** - Meaningful UI when no data exists

#### Security Features
- **Rate Limiting** - Protect against brute force and DoS attacks
  - General API: 100 requests per 15 minutes
  - Write operations: 30 requests per 15 minutes
- **Helmet.js** - Security headers (XSS, clickjacking protection)
- **Input Sanitization** - Prevent injection attacks
- **CORS Configuration** - Controlled cross-origin access
- **MongoDB Injection Prevention** - Mongoose built-in protections

#### Performance Optimization
- **Database Indexing** - Indexes on name, rollNo, and department
- **Query Optimization** - Efficient MongoDB aggregation pipelines
- **Debounced Search** - Reduce unnecessary API calls
- **Pagination** - Load data in chunks for better performance
- **Connection Pooling** - Mongoose connection management

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB |
| **express-validator** | Input validation |
| **helmet** | Security headers |
| **express-rate-limit** | Rate limiting |
| **cors** | Cross-origin requests |
| **swagger-jsdoc** | API documentation generation |
| **swagger-ui-express** | Interactive API docs UI |
| **json2csv** | CSV export functionality |
| **dotenv** | Environment configuration |

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI library |
| **Vite** | Build tool and dev server |
| **Axios** | HTTP client |
| **CSS3** | Styling |

### Development Tools
| Tool | Purpose |
|------|---------|
| **Nodemon** | Auto-restart server on changes |
| **ESLint** | Code linting (optional) |
| **Thunder Client** | API testing (collection included) |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free) or local installation
- **npm** or **yarn** - Package manager

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd project

```

#### 2. Set Up MongoDB

**Option A: MongoDB Atlas (Cloud - Recommended)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Get your connection string
4. Whitelist your IP address (or allow from anywhere for development)

**Option B: Local MongoDB**
- Install MongoDB Community Edition
- Start MongoDB service

#### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://admin:root@cluster0.7m3g83j.mongodb.net/student_management

# Security Configuration (Optional)
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
STRICT_RATE_LIMIT_MAX_REQUESTS=30
```

#### 4. Install and Run Backend

```bash
# Install backend dependencies
npm install

# Start backend server
npm start

# OR with auto-restart (development)
npm run dev
```

Backend will run at: **http://localhost:5000**

#### 5. Install and Run Frontend

Open a **new terminal window**:

```bash
# Navigate to frontend folder
cd frontend

# Install frontend dependencies
npm install

# Start React development server
npm run dev
```

Frontend will run at: **http://localhost:3000**

### Access the Application

| Component | URL | Description |
|-----------|-----|-------------|
| **Frontend UI** | http://localhost:3000 | Main application interface |
| **API Documentation** | http://localhost:5000/api-docs | Interactive Swagger UI |
| **Backend Health** | http://localhost:5000/health | Server status check |

---

## 📁 Project Structure

```
project/
│
├── 📂 frontend/                   # React Frontend Application
│   ├── src/
│   │   ├── components/           # Reusable React components
│   │   │   ├── EmptyState.jsx    # No data placeholder
│   │   │   ├── Loader.jsx        # Loading spinner
│   │   │   ├── Pagination.jsx    # Page navigation
│   │   │   ├── SearchFilterBar.jsx # Search & filter controls
│   │   │   ├── StatsCards.jsx    # Dashboard statistics
│   │   │   ├── StudentForm.jsx   # Add student form
│   │   │   └── StudentTable.jsx  # Student list table
│   │   ├── hooks/
│   │   │   └── useDebounce.js    # Debounce custom hook
│   │   ├── pages/
│   │   │   └── Dashboard.jsx     # Main dashboard page
│   │   ├── services/
│   │   │   └── studentService.js # API communication layer
│   │   ├── App.jsx               # Root component
│   │   └── main.jsx              # Entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── 📂 config/                     # Configuration files
│   ├── db.js                     # MongoDB connection setup
│   └── swagger.js                # Swagger/OpenAPI config
│
├── 📂 controllers/                # Request handlers
│   ├── healthController.js       # Health check endpoint
│   └── studentController.js      # Student CRUD operations
│
├── 📂 middlewares/                # Express middlewares
│   ├── errorHandler.js           # Global error handler
│   ├── security.js               # Rate limiting
│   └── validators.js             # Input validation rules
│
├── 📂 models/                     # Database schemas
│   ├── Counter.js                # Auto-increment counter
│   └── Student.js                # Student schema
│
├── 📂 routes/                     # API routes
│   ├── healthRoutes.js           # Health check routes
│   └── studentRoutes.js          # Student API routes
│
├── 📂 services/                   # Business logic layer
│   └── studentService.js         # Student operations logic
│
├── 📂 utils/                      # Helper functions
│   └── responseHandler.js        # Standard API responses
│
├── 📄 app.js                      # Express app configuration
├── 📄 server.js                   # Server entry point
├── 📄 package.json                # Backend dependencies
├── 📄 .env                        # Environment variables
│
├── 📄 API_REFERENCE.md            # API documentation
├── 📄 ARCHITECTURE.md             # System architecture
├── 📄 FRONTEND_INTEGRATION.md     # Frontend integration guide
└── 📄 README.md                   # This file
```

---

## 📖 API Documentation

### Interactive Swagger UI

Access the full interactive API documentation at: **http://localhost:5000/api-docs**

**Features:**
- 🔍 Try-it-out functionality - Test APIs directly from browser
- 📋 Complete request/response schemas
- ✅ Example values for all endpoints
- 🔒 Security requirements documentation
- 📊 Response status codes

### API Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET** | `/health` | Server and database health check |
| **POST** | `/api/students` | Create a new student |
| **GET** | `/api/students` | Get all students (with filters) |
| **GET** | `/api/students/:id` | Get student by ID |
| **DELETE** | `/api/students/:id` | Delete student by ID |
| **GET** | `/api/students/stats` | Get dashboard statistics |
| **GET** | `/api/students/export` | Export students to CSV |

### Quick API Examples

#### 1. Health Check
```bash
# Check if server is running
curl http://localhost:5000/health
```

**Response:**
```json
{
  "success": true,
  "message": "Server is healthy",
  "data": {
    "status": "OK",
    "timestamp": "2026-03-08T10:30:00.000Z",
    "uptime": 123.456,
    "environment": "development",
    "database": {
      "status": "connected",
      "name": "student_management"
    }
  }
}
```

#### 2. Create Student
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "rollNo": "CS2024001",
    "department": "Computer Science"
  }'
```

#### 3. Get All Students (with filters)
```bash
# Basic: Get all students
curl http://localhost:5000/api/students

# Search by name or roll number
curl http://localhost:5000/api/students?search=john

# Filter by department
curl http://localhost:5000/api/students?department=CSE

# Pagination
curl http://localhost:5000/api/students?page=2&limit=10

# Sort ascending by name
curl http://localhost:5000/api/students?sort=name

# Sort descending by roll number
curl http://localhost:5000/api/students?sort=-rollNo

# Combined filters
curl "http://localhost:5000/api/students?search=sai&department=CSE&sort=name&page=1&limit=10"
```

#### 4. Get Statistics
```bash
curl http://localhost:5000/api/students/stats
```

**Response:**
```json
{
  "success": true,
  "message": "Student statistics retrieved successfully",
  "data": {
    "totalStudents": 25,
    "departmentStats": [
      { "department": "CSE", "count": 10 },
      { "department": "ECE", "count": 8 },
      { "department": "IT", "count": 7 }
    ]
  }
}
```

#### 5. Export to CSV
```bash
curl http://localhost:5000/api/students/export -o students.csv
```

### Error Handling

All API errors follow a standard format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Optional validation errors
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation failed)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

---

## 🎯 Detailed Features

### 1. Student Management (CRUD Operations)

#### Create Student
- ✅ Required fields: name, rollNo, department
- ✅ Automatic roll number uppercasing
- ✅ Duplicate roll number prevention
- ✅ Input validation (2-100 characters)
- ✅ Auto-generated timestamps
- ✅ Supports both manual and auto-generated roll numbers

#### Read Students
- ✅ Get all students with pagination
- ✅ Get single student by ID
- ✅ MongoDB ObjectId validation
- ✅ Optimized queries with `.lean()`
- ✅ Metadata includes total count and pages

#### Update Student
- 🔄 Coming soon (extensible architecture in place)

#### Delete Student
- ✅ Delete by ID with soft validation
- ✅ Returns deleted student data
- ✅ 404 error if student not found
- ✅ Handles invalid ID formats

### 2. Advanced Search & Filtering

#### Search Functionality
- **Type**: Case-insensitive regex search
- **Fields**: Searches both name and rollNo
- **Debouncing**: 500ms delay on frontend to reduce API calls
- **Example**: `?search=john` matches "John Doe", "JOHN123", etc.

#### Department Filtering
- **Type**: Exact match filter
- **Usage**: `?department=CSE`
- **Combinable**: Works with search and other filters

#### Multi-Filter Support
```
GET /api/students?search=sai&department=CSE&sort=name&page=1&limit=10
```
All filters work together seamlessly.

### 3. Pagination System

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Response includes:**
```json
{
  "pagination": {
    "totalStudents": 50,
    "currentPage": 2,
    "totalPages": 5,
    "limit": 10
  }
}
```

**Frontend Integration:**
- Previous/Next buttons
- Page number display
- Automatic re-fetch on page change

### 4. Sorting Capabilities

**Available Sort Fields:**
- `name` - Student name
- `rollNo` - Roll number
- `department` - Department name
- `createdAt` - Creation date

**Sort Direction:**
- Ascending: `?sort=name`
- Descending: `?sort=-name` (prefix with minus)

**Examples:**
```bash
?sort=name          # A to Z
?sort=-name         # Z to A
?sort=createdAt     # Oldest first
?sort=-createdAt    # Newest first
```

### 5. Statistics Dashboard

**Endpoint:** `GET /api/students/stats`

**Returns:**
- Total student count
- Department-wise breakdown
- Uses MongoDB aggregation pipeline
- Real-time data (no caching)

**Frontend Display:**
- Statistics cards at dashboard top 
- Visual breakdown by department
- Auto-refreshes after CRUD operations

### 6. CSV Export

**Endpoint:** `GET /api/students/export`

**Features:**
- Downloads all students as CSV file
- Columns: Name, Roll Number, Department
- Automatic file download in browser
- Headers set for proper file naming
- Uses `json2csv` library for conversion

**Frontend Integration:**
- Single-click export button
- Loading state during generation
- Success/error notifications

### 7. Security Features

#### Rate Limiting
```javascript
// General API: 100 requests per 15 minutes
// Write operations (POST/DELETE): 30 requests per 15 minutes
```

Prevents:
- Brute force attacks
- Denial of service (DoS)
- API abuse

#### Helmet.js Protection
- XSS protection headers
- Clickjacking prevention
- Content type sniffing prevention
- HSTS for secure connections

#### Input Validation
- Express-validator middleware
- Required field validation
- String length validation
- Format validation (roll number)
- Sanitization to prevent injections

#### MongoDB Injection Prevention
- Mongoose automatic type casting
- Schema-level validation
- No direct query string interpolation

### 8. Frontend Features

#### Dashboard Components

**StatsCards**
- Displays total students
- Department-wise breakdown
- Real-time updates
- Responsive grid layout

**SearchFilterBar**
- Real-time search with debouncing
- Department dropdown filter
- Sort options selector
- Clear filter button

**StudentTable**
- Responsive table layout
- Sortable columns
- Delete action with confirmation
- Empty state handling
- Loading skeleton

**StudentForm**
- Add new student
- Real-time validation
- Success/error feedback
- Form reset on success
- Disabled state during submission

**Pagination**
- Previous/Next navigation
- Current page indicator
- Disabled states for boundaries
- Page info display

#### User Experience

- ⏳ **Loading States** - Spinners during API calls
- ✅ **Success Messages** - Confirmation for actions
- ⚠️ **Error Handling** - User-friendly error messages
- 🔄 **Auto-refresh** - Updates after CRUD operations
- 📱 **Responsive Design** - Works on all screen sizes
- 🎨 **Clean UI** - Professional, minimalist design

### 9. Performance Optimization

#### Backend Optimizations
- **Database Indexing**: Indexes on name, rollNo, department
- **Lean Queries**: `.lean()` for faster read operations
- **Aggregation Pipeline**: Efficient statistics calculation
- **Connection Pooling**: Mongoose connection management

#### Frontend Optimizations
- **Debouncing**: 500ms delay for search input
- **Lazy Loading**: Components loaded as needed
- **State Management**: Efficient React state updates
- **API Batching**: Single request for multiple filters

---

## 🔒 Security

### Implemented Security Measures

1. **Helmet.js** - Security headers
   - Prevents XSS attacks
   - Clickjacking protection
   - Content sniffing prevention

2. **Rate Limiting**
   - API-wide: 100 requests/15 minutes
   - Write operations: 30 requests/15 minutes
   - Per IP address tracking

3. **Input Validation**
   - Express-validator middleware
   - Required field validation
   - Type checking
   - Length restrictions

4. **CORS Configuration**
   - Controlled cross-origin access
   - Configurable allowed origins
   - Method restrictions

5. **MongoDB Security**
   - Mongoose schema validation
   - No raw query execution
   - Automatic type casting
   - Injection prevention

6. **Error Handling**
   - No sensitive data in errors
   - Generic error messages to clients
   - Detailed logging for debugging

### Security Best Practices

✅ Use environment variables for secrets  
✅ Keep dependencies updated  
✅ Use HTTPS in production  
✅ Implement authentication (planned feature)  
✅ Regular security audits  
✅ Database access restrictions  

---

## ⚙️ Environment Configuration

### Required Environment Variables

Create a `.env` file in the project root:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_management

# Security Configuration (Optional - Has defaults)
RATE_LIMIT_WINDOW_MS=900000          # 15 minutes in milliseconds
RATE_LIMIT_MAX_REQUESTS=100          # Max requests per window
STRICT_RATE_LIMIT_MAX_REQUESTS=30    # Max write operations per window
```

### Optional Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 5000 | Server port number |
| `NODE_ENV` | development | Environment mode |
| `RATE_LIMIT_WINDOW_MS` | 900000 | Rate limit window (15 min) |
| `RATE_LIMIT_MAX_REQUESTS` | 100 | Max API requests per window |
| `STRICT_RATE_LIMIT_MAX_REQUESTS` | 30 | Max write requests per window |

---

## 🧪 Testing

### Run Test Suite

```bash
# Run all tests
npm test

# Run security tests
npm run test:security
```

### Test Coverage

**Total Tests**: 33 automated tests  
**Pass Rate**: ~88% (29/33 passing)

**Test Categories:**
1. **Phase 1**: Health Check (6 tests)
2. **Phase 2**: CRUD Operations (6 tests)
3. **Phase 3**: Delete Functionality (5 tests)
4. **Phase 4**: Search, Filter & Pagination (9 tests)
5. **Phase 5**: Sorting, Stats & Export (7 tests)

---

## 🚀 Deployment

### Recommended Platforms

**Backend:**
- Heroku, Railway, Render, DigitalOcean

**Frontend:**
- Vercel, Netlify, GitHub Pages

**Database:**
- MongoDB Atlas (free tier available)

### Deployment Checklist

- [ ] MongoDB Atlas cluster configured
- [ ] Backend deployed with environment variables
- [ ] Frontend built and deployed
- [ ] Frontend API URL updated to production
- [ ] CORS configured for production
- [ ] SSL/HTTPS enabled

---

## 📚 Additional Documentation

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture
- **[API_REFERENCE.md](API_REFERENCE.md)** - Complete API reference
- **[FRONTEND_INTEGRATION.md](FRONTEND_INTEGRATION.md)** - Frontend integration guide

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📋 Future Enhancements

- [ ] Update student functionality
- [ ] Authentication & Authorization (JWT)
- [ ] Role-based access control
- [ ] Bulk CSV import
- [ ] Advanced analytics and charts
- [ ] Email notifications
- [ ] Mobile application
- [ ] Real-time updates with WebSockets

---

## 🐛 Troubleshooting

**Backend won't start:**
- Check MongoDB connection
- Verify .env file exists
- Check port 5000 availability

**Frontend won't connect:**
- Verify backend is running on port 5000
- Check CORS configuration
- Check browser console for errors

**Database connection error:**
- Verify MongoDB URI
- Check network connectivity
- Verify IP whitelist in MongoDB Atlas

---

## 📊 Project Statistics

- **Total Files**: 30+
- **Backend Code**: 2000+ lines
- **Frontend Code**: 1500+ lines
- **Components**: 10+
- **API Endpoints**: 7
- **Test Cases**: 33
- **Documentation Files**: 10+

---

## 🏁 Quick Reference

### Start Development

```bash
# Terminal 1 - Backend
npm install && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm install && npm run dev
```

### Key URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| API Docs | http://localhost:5000/api-docs |
| Health Check | http://localhost:5000/health |

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">

**⭐ If you find this project helpful, please give it a star! ⭐**

Made with ❤️ for educational purposes

</div>

