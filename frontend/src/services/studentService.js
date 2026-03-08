import axios from 'axios';

// Base URL for API
const BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Student Service - All API calls for student management
const studentService = {
  /**
   * Get all students with optional filters, search, sorting and pagination
   * @param {Object} params - Query parameters
   * @param {string} params.search - Search term for name or rollNo
   * @param {string} params.department - Filter by department
   * @param {number} params.page - Page number (default: 1)
   * @param {number} params.limit - Items per page (default: 10)
   * @param {string} params.sort - Sort field and order (e.g., 'name', '-name', 'rollNo', '-rollNo')
   * @returns {Promise} Response with students array and pagination data
   */
  getStudents: async (params = {}) => {
    try {
      const response = await apiClient.get('/students', { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch students' };
    }
  },

  /**
   * Create a new student
   * @param {Object} studentData - Student data
   * @param {string} studentData.name - Student name
   * @param {string} studentData.rollNo - Student roll number
   * @param {string} studentData.department - Student department
   * @returns {Promise} Response with created student data
   */
  createStudent: async (studentData) => {
    try {
      const response = await apiClient.post('/students', studentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to create student' };
    }
  },

  /**
   * Get student by ID
   * @param {string} id - Student ID
   * @returns {Promise} Response with student data
   */
  getStudentById: async (id) => {
    try {
      const response = await apiClient.get(`/students/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch student' };
    }
  },

  /**
   * Delete student by ID
   * @param {string} id - Student ID
   * @returns {Promise} Response with success message
   */
  deleteStudent: async (id) => {
    try {
      const response = await apiClient.delete(`/students/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to delete student' };
    }
  },

  /**
   * Get student statistics
   * @returns {Promise} Response with total count and department-wise breakdown
   */
  getStats: async () => {
    try {
      const response = await apiClient.get('/students/stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || { success: false, message: 'Failed to fetch statistics' };
    }
  },

  /**
   * Export students to CSV
   * Downloads CSV file directly
   */
  exportCSV: async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students/export', {
        responseType: 'blob', // Important for file download
      });
      
      // Create a blob URL and trigger download
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `students_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      return { success: true, message: 'CSV downloaded successfully' };
    } catch (error) {
      throw { success: false, message: 'Failed to export CSV' };
    }
  },
};

export default studentService;
