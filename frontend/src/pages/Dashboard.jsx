import React, { useState, useEffect } from 'react';
import studentService from '../services/studentService';
import useDebounce from '../hooks/useDebounce';
import StudentForm from '../components/StudentForm';
import SearchFilterBar from '../components/SearchFilterBar';
import StudentTable from '../components/StudentTable';
import Pagination from '../components/Pagination';
import StatsCards from '../components/StatsCards';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import './Dashboard.css';

/**
 * Dashboard Page
 * Main page that integrates all student management features
 */
function Dashboard() {
  // State management
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  
  // Filter and search state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedSort, setSelectedSort] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  
  // Pagination metadata
  const [pagination, setPagination] = useState({
    totalStudents: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 10,
  });
  
  // Messages
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Debounce search term to avoid API calls on every keystroke
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Fetch students whenever filters change
  useEffect(() => {
    fetchStudents();
  }, [debouncedSearchTerm, selectedDepartment, selectedSort, currentPage]);

  // Fetch stats on component mount
  useEffect(() => {
    fetchStats();
  }, []);

  // Clear messages after 5 seconds
  useEffect(() => {
    if (successMessage || errorMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('');
        setErrorMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, errorMessage]);

  /**
   * Fetch students from API with current filters
   */
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 10,
      };

      if (debouncedSearchTerm) {
        params.search = debouncedSearchTerm;
      }

      if (selectedDepartment) {
        params.department = selectedDepartment;
      }

      if (selectedSort) {
        params.sort = selectedSort;
      }

      const response = await studentService.getStudents(params);
      
      if (response.success) {
        setStudents(response.data.students);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      setErrorMessage(error.message || 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch statistics from API
   */
  const fetchStats = async () => {
    try {
      const response = await studentService.getStats();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  /**
   * Handle adding a new student
   */
  const handleAddStudent = async (studentData) => {
    setFormLoading(true);
    try {
      const response = await studentService.createStudent(studentData);
      
      if (response.success) {
        const student = response.data;
        
        // Show roll number in success message (especially useful for auto-generated)
        let message = `Student "${studentData.name}" added successfully! 🎉`;
        if (studentData.rollNoMode === 'auto') {
          message += ` Roll No: ${student.rollNo}`;
        }
        
        setSuccessMessage(message);
        
        // Refresh the list and stats
        await fetchStudents();
        await fetchStats();
        
        // Reset to first page if not already there
        if (currentPage !== 1) {
          setCurrentPage(1);
        }
        
        return true; // Indicate success to form component
      }
    } catch (error) {
      setErrorMessage(error.message || 'Failed to add student');
      return false; // Indicate failure to form component
    } finally {
      setFormLoading(false);
    }
  };

  /**
   * Handle deleting a student
   */
  const handleDeleteStudent = async (studentId) => {
    setDeleteLoading(true);
    try {
      const response = await studentService.deleteStudent(studentId);
      
      if (response.success) {
        setSuccessMessage('Student deleted successfully! ✅');
        
        // Refresh the list and stats
        await fetchStudents();
        await fetchStats();
      }
    } catch (error) {
      setErrorMessage(error.message || 'Failed to delete student');
    } finally {
      setDeleteLoading(false);
    }
  };

  /**
   * Handle exporting students to CSV
   */
  const handleExportCSV = async () => {
    setExportLoading(true);
    try {
      const response = await studentService.exportCSV();
      if (response.success) {
        setSuccessMessage('CSV exported successfully! 📥');
      }
    } catch (error) {
      setErrorMessage(error.message || 'Failed to export CSV');
    } finally {
      setExportLoading(false);
    }
  };

  /**
   * Handle page change
   */
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Handle search term change
   */
  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1); // Reset to first page on search
  };

  /**
   * Handle department filter change
   */
  const handleDepartmentChange = (value) => {
    setSelectedDepartment(value);
    setCurrentPage(1); // Reset to first page on filter change
  };

  /**
   * Handle sort change
   */
  const handleSortChange = (value) => {
    setSelectedSort(value);
    setCurrentPage(1); // Reset to first page on sort change
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">🎓 Student Management System</h1>
        <p className="dashboard-subtitle">Manage your students efficiently</p>
      </header>

      {/* Success Message */}
      {successMessage && (
        <div className="message message-success">
          {successMessage}
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="message message-error">
          {errorMessage}
        </div>
      )}

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Add Student Form */}
      <StudentForm onSubmit={handleAddStudent} loading={formLoading} />

      {/* Search, Filter, and Export Controls */}
      <SearchFilterBar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={handleDepartmentChange}
        selectedSort={selectedSort}
        onSortChange={handleSortChange}
        onExport={handleExportCSV}
        exportLoading={exportLoading}
      />

      {/* Students Table or Loading/Empty State */}
      {loading ? (
        <Loader message="Loading students..." />
      ) : students.length > 0 ? (
        <>
          <StudentTable
            students={students}
            onDelete={handleDeleteStudent}
            deleteLoading={deleteLoading}
          />
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            totalStudents={pagination.totalStudents}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <EmptyState
          message="No students found"
          icon="📚"
          description={
            searchTerm || selectedDepartment
              ? 'Try adjusting your search or filters'
              : 'Add your first student using the form above'
          }
        />
      )}
    </div>
  );
}

export default Dashboard;
