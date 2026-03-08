# Student Management System - React Frontend

Professional React frontend for the Student Management System. Built with React + Vite + Axios.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- Backend server running on http://localhost:5000

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: **http://localhost:3000**

## 📁 Project Structure

```
src/
├── components/       # Reusable React components
├── hooks/            # Custom React hooks
├── pages/            # Page components
├── services/         # API service layer
├── App.jsx           # Main App component
└── main.jsx          # React entry point
```

## ✨ Features

- ✅ Add Student Form with validation
- ✅ Search by name or roll number (debounced)
- ✅ Filter by department
- ✅ Sort (name, roll number, department)
- ✅ Pagination
- ✅ Delete student with confirmation
- ✅ Export to CSV
- ✅ Real-time statistics dashboard
- ✅ Loading states & error handling
- ✅ Responsive design

## 🧪 Testing

See [PHASE7_GUIDE.md](../PHASE7_GUIDE.md) for comprehensive testing checklist.

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📚 Documentation

- **Complete Guide**: [PHASE7_GUIDE.md](../PHASE7_GUIDE.md)
- **Backend API**: http://localhost:5000/api-docs
- **API Reference**: [API_REFERENCE.md](../API_REFERENCE.md)

## 🎨 Tech Stack

- **React** 18.2 - UI library
- **Vite** 5.0 - Build tool
- **Axios** 1.6 - HTTP client
- **CSS3** - Styling (no frameworks)

## 📝 Component Overview

### Core Components
- **Dashboard** - Main page integrating all features
- **StudentForm** - Add student with validation
- **StudentTable** - Display students with delete
- **SearchFilterBar** - Search, filter, sort, export
- **Pagination** - Navigate pages
- **StatsCards** - Dashboard statistics

### Utility Components
- **Loader** - Loading spinner
- **EmptyState** - No data state

### Custom Hooks
- **useDebounce** - Debounce search input

## 🐛 Troubleshooting

### Backend Connection Issues
Ensure backend is running on http://localhost:5000 and CORS is enabled.

### CORS Errors
Backend already has CORS configured. If issues persist, restart backend.

### Search Not Debouncing
Check useDebounce hook is properly imported and used.

## 📞 Quick Links

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Swagger Docs**: http://localhost:5000/api-docs

---

**Built with ❤️ for KMIT Hackathon**
