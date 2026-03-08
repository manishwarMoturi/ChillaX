# Frontend Integration Guide

## 🎯 Backend API Contract

This guide provides everything a frontend developer needs to integrate with the Student Management System backend.

---

## 📍 Base Configuration

### API Base URL
```javascript
const API_BASE_URL = 'http://localhost:5000';
```

### CORS Status
✅ **CORS is enabled** - Frontend can run on any port/domain

### Content Type
All API requests and responses use `application/json` (except CSV export which uses `text/csv`)

---

## 🔌 Complete API Reference

### 1. Health Check

**Endpoint:** `GET /health`

**Purpose:** Check if backend server and database are running

**Request:**
```javascript
fetch('http://localhost:5000/health')
```

**Response (200):**
```json
{
  "success": true,
  "message": "Server is healthy",
  "data": {
    "status": "OK",
    "timestamp": "2026-03-07T10:30:00.000Z",
    "uptime": 123.456,
    "environment": "development",
    "database": {
      "status": "connected",
      "name": "student_management"
    },
    "server": {
      "nodeVersion": "v22.12.0",
      "platform": "win32"
    }
  }
}
```

**Use Case:** Display server status indicator in dashboard

---

### 2. Create Student

**Endpoint:** `POST /api/students`

**Purpose:** Add a new student to the database

**Request:**
```javascript
fetch('http://localhost:5000/api/students', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: "John Doe",
    rollNo: "CS2024001",
    department: "Computer Science"
  })
})
```

**Request Body Schema:**
```typescript
{
  name: string;      // Required, 2-100 characters
  rollNo: string;    // Required, unique (auto-converted to uppercase)
  department: string; // Required, 2-100 characters
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "rollNo": "CS2024001",
    "department": "Computer Science",
    "createdAt": "2026-03-07T10:30:00.000Z",
    "updatedAt": "2026-03-07T10:30:00.000Z"
  }
}
```

**Error Response (400 - Validation):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Name is required",
      "path": "name",
      "location": "body"
    }
  ]
}
```

**Error Response (409 - Duplicate):**
```json
{
  "success": false,
  "message": "Student with this rollNo already exists"
}
```

**Validation Rules:**
- `name`: Required, 2-100 characters
- `rollNo`: Required, unique (case-insensitive)
- `department`: Required, 2-100 characters

---

### 3. Get All Students (Advanced)

**Endpoint:** `GET /api/students`

**Purpose:** Retrieve students with search, filter, pagination, and sorting

**Query Parameters (All Optional):**
- `search` (string) - Search by name or roll number (case-insensitive)
- `department` (string) - Filter by exact department name
- `page` (number) - Page number, default: 1
- `limit` (number) - Items per page, default: 10
- `sort` (string) - Sort field with optional `-` prefix for descending
  - Allowed: `name`, `-name`, `rollNo`, `-rollNo`, `department`, `-department`, `createdAt`, `-createdAt`

**Example Requests:**

```javascript
// Get all students (paginated)
fetch('http://localhost:5000/api/students');

// Search by name
fetch('http://localhost:5000/api/students?search=john');

// Filter by department
fetch('http://localhost:5000/api/students?department=Computer Science');

// Pagination
fetch('http://localhost:5000/api/students?page=2&limit=5');

// Sort by name (A-Z)
fetch('http://localhost:5000/api/students?sort=name');

// Sort by roll number (descending)
fetch('http://localhost:5000/api/students?sort=-rollNo');

// Combined: Search CSE students, sort by name, page 1, 10 per page
fetch('http://localhost:5000/api/students?search=sai&department=CSE&sort=name&page=1&limit=10');
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Students retrieved successfully",
  "data": {
    "students": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "rollNo": "CS2024001",
        "department": "Computer Science",
        "createdAt": "2026-03-07T10:30:00.000Z",
        "updatedAt": "2026-03-07T10:30:00.000Z"
      }
      // ... more students
    ],
    "pagination": {
      "totalStudents": 100,
      "currentPage": 1,
      "totalPages": 10,
      "limit": 10
    }
  }
}
```

**Response Schema:**
```typescript
{
  success: boolean;
  message: string;
  data: {
    students: Array<{
      _id: string;
      name: string;
      rollNo: string;
      department: string;
      createdAt: string; // ISO 8601
      updatedAt: string; // ISO 8601
    }>;
    pagination: {
      totalStudents: number;
      currentPage: number;
      totalPages: number;
      limit: number;
    };
  };
}
```

---

### 4. Get Student by ID

**Endpoint:** `GET /api/students/:id`

**Purpose:** Retrieve a single student by MongoDB ObjectId

**Request:**
```javascript
const studentId = '507f1f77bcf86cd799439011';
fetch(`http://localhost:5000/api/students/${studentId}`);
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Student retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "rollNo": "CS2024001",
    "department": "Computer Science",
    "createdAt": "2026-03-07T10:30:00.000Z",
    "updatedAt": "2026-03-07T10:30:00.000Z"
  }
}
```

**Error Response (400 - Invalid ID):**
```json
{
  "success": false,
  "message": "Invalid student ID format"
}
```

**Error Response (404 - Not Found):**
```json
{
  "success": false,
  "message": "Student not found"
}
```

---

### 5. Delete Student

**Endpoint:** `DELETE /api/students/:id`

**Purpose:** Permanently delete a student

**Request:**
```javascript
const studentId = '507f1f77bcf86cd799439011';
fetch(`http://localhost:5000/api/students/${studentId}`, {
  method: 'DELETE'
});
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "rollNo": "CS2024001",
    "department": "Computer Science",
    "createdAt": "2026-03-07T10:30:00.000Z",
    "updatedAt": "2026-03-07T10:30:00.000Z"
  }
}
```

**Error Responses:** Same as Get Student by ID (400, 404)

---

### 6. Get Statistics (Dashboard)

**Endpoint:** `GET /api/students/stats`

**Purpose:** Get total student count and department-wise breakdown

**Request:**
```javascript
fetch('http://localhost:5000/api/students/stats');
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Student statistics retrieved successfully",
  "data": {
    "totalStudents": 100,
    "departmentStats": [
      {
        "department": "Computer Science",
        "count": 35
      },
      {
        "department": "Electrical Engineering",
        "count": 28
      },
      {
        "department": "Mechanical Engineering",
        "count": 22
      }
      // ... sorted by count descending
    ]
  }
}
```

**Use Case:** Dashboard charts and statistics display

---

### 7. Export to CSV

**Endpoint:** `GET /api/students/export`

**Purpose:** Download all student records in CSV format

**Request:**
```javascript
// Open in new window/tab for download
window.open('http://localhost:5000/api/students/export', '_blank');

// Or download via JavaScript
fetch('http://localhost:5000/api/students/export')
  .then(response => response.blob())
  .then(blob => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'students.csv';
    a.click();
  });
```

**Response Headers:**
```
Content-Type: text/csv
Content-Disposition: attachment; filename=students.csv
```

**CSV Format:**
```csv
"Name","Roll Number","Department"
"John Doe","CS2024001","Computer Science"
"Jane Smith","ECE2024001","Electrical Engineering"
```

---

## 🛠️ Suggested Frontend API Service Structure

### React/TypeScript Example

```typescript
// services/api.ts

const API_BASE_URL = 'http://localhost:5000';

// Types
interface Student {
  _id: string;
  name: string;
  rollNo: string;
  department: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Array<{ msg: string; path: string }>;
}

interface PaginatedStudents {
  students: Student[];
  pagination: {
    totalStudents: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

interface Statistics {
  totalStudents: number;
  departmentStats: Array<{
    department: string;
    count: number;
  }>;
}

// API Service Class
class StudentAPIService {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  // Health Check
  async checkHealth(): Promise<ApiResponse<any>> {
    const response = await fetch(`${this.baseURL}/health`);
    return response.json();
  }

  // Create Student
  async createStudent(student: {
    name: string;
    rollNo: string;
    department: string;
  }): Promise<ApiResponse<Student>> {
    const response = await fetch(`${this.baseURL}/api/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    return response.json();
  }

  // Get All Students (with filters)
  async getStudents(params?: {
    search?: string;
    department?: string;
    page?: number;
    limit?: number;
    sort?: string;
  }): Promise<ApiResponse<PaginatedStudents>> {
    const queryString = new URLSearchParams(
      Object.entries(params || {}).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== '') {
          acc[key] = String(value);
        }
        return acc;
      }, {} as Record<string, string>)
    ).toString();

    const url = queryString
      ? `${this.baseURL}/api/students?${queryString}`
      : `${this.baseURL}/api/students`;

    const response = await fetch(url);
    return response.json();
  }

  // Get Student by ID
  async getStudentById(id: string): Promise<ApiResponse<Student>> {
    const response = await fetch(`${this.baseURL}/api/students/${id}`);
    return response.json();
  }

  // Delete Student
  async deleteStudent(id: string): Promise<ApiResponse<Student>> {
    const response = await fetch(`${this.baseURL}/api/students/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // Get Statistics
  async getStatistics(): Promise<ApiResponse<Statistics>> {
    const response = await fetch(`${this.baseURL}/api/students/stats`);
    return response.json();
  }

  // Export CSV
  exportCSV(): void {
    window.open(`${this.baseURL}/api/students/export`, '_blank');
  }
}

// Export singleton instance
export const studentAPI = new StudentAPIService();
export type { Student, ApiResponse, PaginatedStudents, Statistics };
```

### Usage in React Components

```typescript
// components/StudentList.tsx
import { useState, useEffect } from 'react';
import { studentAPI, Student } from '../services/api';

function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    fetchStudents();
  }, [search, department, page, sort]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getStudents({
        search,
        department,
        page,
        limit: 10,
        sort
      });

      if (response.success && response.data) {
        setStudents(response.data.students);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this student?')) {
      const response = await studentAPI.deleteStudent(id);
      if (response.success) {
        fetchStudents(); // Refresh list
      }
    }
  };

  // ... render component
}
```

---

## ⚠️ Error Handling

### HTTP Status Codes
- **200** - Success
- **201** - Created
- **400** - Bad Request (validation error or invalid ID)
- **404** - Not Found
- **409** - Conflict (duplicate roll number)
- **500** - Server Error

### Error Response Format
All errors follow this structure:
```json
{
  "success": false,
  "message": "Error description"
}
```

### Validation Errors (400)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Name is required",
      "path": "name",
      "location": "body"
    }
  ]
}
```

### Suggested Error Handling
```typescript
async function handleAPICall<T>(
  apiCall: () => Promise<ApiResponse<T>>
): Promise<T | null> {
  try {
    const response = await apiCall();
    
    if (response.success && response.data) {
      return response.data;
    } else {
      // Handle error
      if (response.errors) {
        // Validation errors
        const errorMessages = response.errors
          .map(err => err.msg)
          .join(', ');
        alert(errorMessages);
      } else {
        // General error
        alert(response.message);
      }
      return null;
    }
  } catch (error) {
    alert('Network error: ' + error.message);
    return null;
  }
}
```

---

## 🎨 UI/UX Recommendations

### Dashboard
- Total students count (from `/api/students/stats`)
- Department-wise pie chart (from `/api/students/stats`)
- Recent students list (GET `/api/students?limit=5&sort=-createdAt`)

### Student List Page
- Search bar (updates `search` param)
- Department filter dropdown (updates `department` param)
- Sort dropdown (name, rollNo, department, createdAt)
- Pagination controls (page numbers)
- Delete button for each student
- Export CSV button (calls `/api/students/export`)

### Add Student Form
- Name input (text, required, 2-100 chars)
- Roll Number input (text, required, unique)
- Department input (text or dropdown, required)
- Submit button (POST `/api/students`)
- Display validation errors below each field

### Student Detail Page
- Display all student information
- Edit button (not implemented yet)
- Delete button (DELETE `/api/students/:id`)

---

## 🧪 Testing Frontend Integration

### Test Checklist

1. **Health Check**
   - [ ] Display server status on dashboard
   - [ ] Show green/red indicator based on health

2. **Create Student**
   - [ ] Form validation works
   - [ ] Success message shown on creation
   - [ ] Error shown for duplicate rollNo
   - [ ] Roll number auto-converts to uppercase

3. **Get Students**
   - [ ] List displays all students
   - [ ] Search filters results
   - [ ] Department filter works
   - [ ] Pagination works
   - [ ] Sorting works (ascending/descending)

4. **Get Student by ID**
   - [ ] Navigate to detail page
   - [ ] Display student information
   - [ ] Handle "not found" gracefully

5. **Delete Student**
   - [ ] Confirmation dialog appears
   - [ ] Student deleted successfully
   - [ ] List refreshes after deletion

6. **Statistics**
   - [ ] Dashboard shows total count
   - [ ] Department breakdown displays
   - [ ] Chart visualization works

7. **CSV Export**
   - [ ] CSV downloads successfully
   - [ ] File opens in Excel/Sheets
   - [ ] Data is correct

---

## 📚 Additional Resources

### Swagger API Documentation
```
http://localhost:5000/api-docs
```
Use this for interactive API testing and schema reference.

### Sample API Calls (curl)

```bash
# Health Check
curl http://localhost:5000/health

# Create Student
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","rollNo":"CS2024001","department":"Computer Science"}'

# Get All Students
curl http://localhost:5000/api/students

# Search
curl "http://localhost:5000/api/students?search=john"

# Filter and Sort
curl "http://localhost:5000/api/students?department=CSE&sort=name"

# Get Student by ID
curl http://localhost:5000/api/students/507f1f77bcf86cd799439011

# Delete Student
curl -X DELETE http://localhost:5000/api/students/507f1f77bcf86cd799439011

# Statistics
curl http://localhost:5000/api/students/stats

# Export CSV
curl http://localhost:5000/api/students/export
```

---

## ✅ Backend is Ready!

The backend provides:
- ✅ RESTful API design
- ✅ Consistent response format
- ✅ Comprehensive error handling
- ✅ CORS enabled
- ✅ Interactive documentation (Swagger)
- ✅ Pagination support
- ✅ Search and filter
- ✅ Sorting
- ✅ Statistics/analytics
- ✅ CSV export

**Start building your frontend with confidence!** 🚀
