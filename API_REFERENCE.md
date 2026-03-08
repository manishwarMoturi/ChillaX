# Student Management System - API Quick Reference

## 🎯 Base URL
```
http://localhost:5000
```

## 📋 All Endpoints

### 1. Health Check
```http
GET /health
```
✅ Returns server status, uptime, database connection

---

### 2. Create Student
```http
POST /api/students
Content-Type: application/json

{
  "name": "John Doe",
  "rollNo": "CS2024001",
  "department": "Computer Science"
}
```
✅ Creates new student
✅ Validates input (name, rollNo, department required)
✅ Prevents duplicate rollNo

---

### 3. Get All Students (Advanced)
```http
GET /api/students?search=<text>&department=<dept>&page=<num>&limit=<num>&sort=<field>
```

**Query Parameters:**
- `search` - Search name or rollNo (optional)
- `department` - Filter by department (optional)
- `page` - Page number, default 1 (optional)
- `limit` - Items per page, default 10 (optional)
- `sort` - Sort field: name, rollNo, department, createdAt (optional)
  - Prefix with `-` for descending (e.g., `-name`)

**Examples:**
```
GET /api/students                                    # All students
GET /api/students?search=john                        # Search
GET /api/students?department=CSE                     # Filter
GET /api/students?page=2&limit=5                     # Pagination
GET /api/students?sort=name                          # Sort A-Z
GET /api/students?sort=-rollNo                       # Sort descending
GET /api/students?search=sai&department=CSE&sort=name&page=1&limit=10  # Combined
```

✅ Regex-based search (case-insensitive)
✅ Multiple filters combinable
✅ Pagination with metadata
✅ Multi-field sorting

---

### 4. Get Student by ID
```http
GET /api/students/:id
```

**Example:**
```
GET /api/students/507f1f77bcf86cd799439011
```

✅ Returns single student
✅ Validates MongoDB ObjectId format
✅ 404 if not found

---

### 5. Delete Student
```http
DELETE /api/students/:id
```

**Example:**
```
DELETE /api/students/507f1f77bcf86cd799439011
```

✅ Deletes student permanently
✅ Returns deleted student data
✅ Validates ID format
✅ 404 if not found

---

### 6. Statistics (Dashboard) 🆕
```http
GET /api/students/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalStudents": 10,
    "departmentStats": [
      { "department": "CSE", "count": 3 },
      { "department": "ECE", "count": 2 },
      { "department": "IT", "count": 2 }
    ]
  }
}
```

✅ Total student count
✅ Department-wise breakdown
✅ Sorted by count (highest first)
✅ Uses MongoDB aggregation

---

### 7. Export CSV 🆕
```http
GET /api/students/export
```

**Response:**
```csv
"Name","Roll Number","Department"
"John Doe","CS2024001","Computer Science"
"Sai Charan","CSE101","CSE"
```

**Headers:**
```
Content-Type: text/csv
Content-Disposition: attachment; filename=students.csv
```

✅ Downloads CSV file
✅ All students exported
✅ Sorted by rollNo
✅ Compatible with Excel/Google Sheets

---

## 🎨 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

### Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Name is required",
      "path": "name"
    }
  ]
}
```

---

## 📊 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Success |
| 201 | Created - Student created |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Student doesn't exist |
| 409 | Conflict - Duplicate rollNo |
| 500 | Server Error - Internal error |

---

## 🧪 Testing

```bash
# Run all automated tests
npm test

# Test individual endpoint
curl http://localhost:5000/api/students/stats
```

**33 Automated Tests Available:**
- Phase 1: Health Check (6 tests)
- Phase 2: CRUD (6 tests)
- Phase 3: Delete (5 tests)
- Phase 4: Search/Filter/Pagination (9 tests)
- Phase 5: Sorting/Stats/Export (7 tests)

---

## 🔥 Power User Tips

### Combine All Features
```
GET /api/students?search=sai&department=CSE&sort=-rollNo&page=1&limit=5
```
→ Search "sai" in CSE department, sort by rollNo descending, first page with 5 results

### Get Top 10 Students Alphabetically
```
GET /api/students?sort=name&limit=10
```

### Download Department Report
```bash
# 1. Get stats
curl http://localhost:5000/api/students/stats

# 2. Export CSV
curl http://localhost:5000/api/students/export > students.csv
```

### Search Across Fields
Search works on both name AND rollNo simultaneously:
```
GET /api/students?search=101
```
→ Finds students with "101" in name OR rollNo

---

## 📚 Additional Resources

- [Complete README](README.md)
- [MongoDB Setup Guide](MONGODB_SETUP.md)
- [Phase 2 Guide - CRUD](PHASE2_GUIDE.md)
- [Phase 4 Guide - Search/Filter](PHASE4_GUIDE.md)
- [Phase 5 Guide - Sorting/Stats/Export](PHASE5_GUIDE.md)
- [Project Complete Summary](PROJECT_COMPLETE.md)

---

**Version:** 1.0.0  
**All Phases Complete!** ✅
