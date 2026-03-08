const Student = require('../models/Student');
const Counter = require('../models/Counter');

/**
 * Service layer for Student operations
 * Contains business logic
 */

/**
 * Generate roll number automatically
 * Format: YY + CURRICULUM + BRANCHCODE + 3-digit sequence
 * Example: 24R23CSE001, 24R23ECE002
 * 
 * @param {Object} params - { joiningYear, curriculum, branchCode }
 * @returns {Promise<string>} - Generated roll number
 */
const generateRollNumber = async ({ joiningYear, curriculum, branchCode }) => {
  try {
    // Extract last 2 digits of year
    const yearSuffix = joiningYear.toString().slice(-2);
    
    // Build prefix: YY + CURRICULUM + BRANCHCODE
    const prefix = `${yearSuffix}${curriculum}${branchCode}`;
    
    // Get next sequence number atomically
    const sequence = await Counter.getNextSequence(prefix);
    
    // Format sequence with leading zeros (3 digits)
    const sequenceStr = sequence.toString().padStart(3, '0');
    
    // Combine to create final roll number
    const rollNo = `${prefix}${sequenceStr}`;
    
    return rollNo;
  } catch (error) {
    throw new Error(`Failed to generate roll number: ${error.message}`);
  }
};

/**
 * Create a new student
 * Supports two modes:
 * 1. Manual: User provides rollNo directly
 * 2. Auto: System generates rollNo from joiningYear, curriculum, and department (as branchCode)
 */
const createStudent = async (studentData) => {
  try {
    const { rollNoMode, joiningYear, curriculum, ...restData } = studentData;
    
    let rollNo;
    
    // Determine roll number based on mode
    if (rollNoMode === 'auto') {
      // Auto-generate roll number using department as branchCode
      rollNo = await generateRollNumber({ joiningYear, curriculum, branchCode: restData.department });
    } else {
      // Manual mode - use provided rollNo
      rollNo = studentData.rollNo;
    }
    
    // Create student with final rollNo
    const student = new Student({
      ...restData,
      rollNo
    });
    
    await student.save();
    return student;
  } catch (error) {
    // Handle duplicate rollNo error
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern)[0];
      throw new Error(`Student with this ${duplicateField} already exists`);
    }
    throw error;
  }
};

/**
 * Get all students with search, filter, pagination, and sorting
 * @param {Object} filters - { search, department, page, limit, sort }
 */
const getAllStudents = async (filters = {}) => {
  try {
    const { search, department, page = 1, limit = 10, sort } = filters;
    
    // Build dynamic query
    const query = {};
    
    // Search: partial matching on name and rollNo
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { rollNo: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Filter by department
    if (department) {
      query.department = department;
    }
    
    // Build sort object
    let sortObject = { createdAt: -1 }; // Default: newest first
    
    if (sort) {
      // Allowed sort fields for security
      const allowedSortFields = ['name', 'rollNo', 'department', 'createdAt'];
      
      // Check if descending (starts with -)
      const isDescending = sort.startsWith('-');
      const sortField = isDescending ? sort.substring(1) : sort;
      
      // Validate field
      if (allowedSortFields.includes(sortField)) {
        sortObject = { [sortField]: isDescending ? -1 : 1 };
      }
      // If invalid, keep default sort
    }
    
    // Calculate pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;
    
    // Execute query with pagination
    // Use .lean() for better performance (returns plain JS objects)
    // Use .select() to return only required fields
    const students = await Student.find(query)
      .select('name rollNo department createdAt updatedAt')
      .sort(sortObject)
      .skip(skip)
      .limit(limitNum)
      .lean();
    
    // Get total count for pagination metadata
    const totalStudents = await Student.countDocuments(query);
    
    return {
      students,
      pagination: {
        totalStudents,
        currentPage: pageNum,
        totalPages: Math.ceil(totalStudents / limitNum),
        limit: limitNum
      }
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Get student by ID
 */
const getStudentById = async (id) => {
  try {
    const student = await Student.findById(id)
      .select('name rollNo department createdAt updatedAt')
      .lean();
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  } catch (error) {
    throw error;
  }
};

/**
 * Get student count
 */
const getStudentCount = async () => {
  try {
    const count = await Student.countDocuments();
    return count;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete student by ID
 */
const deleteStudentById = async (id) => {
  try {
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      throw new Error('Student not found');
    }
    return student;
  } catch (error) {
    throw error;
  }
};

/**
 * Get student statistics
 * Returns total count and department-wise breakdown
 */
const getStudentStats = async () => {
  try {
    // Get total count
    const totalStudents = await Student.countDocuments();
    
    // Get department-wise count using aggregation
    const departmentStats = await Student.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          department: '$_id',
          count: 1
        }
      },
      {
        $sort: { count: -1 } // Sort by count descending
      }
    ]);
    
    // Convert array to object format for frontend
    const byDepartment = {};
    departmentStats.forEach(stat => {
      byDepartment[stat.department] = stat.count;
    });
    
    return {
      totalStudents,
      byDepartment
    };
  } catch (error) {
    throw error;
  }
};

/**
 * Get all students for CSV export
 * Returns all students without pagination
 */
const getAllStudentsForExport = async () => {
  try {
    const students = await Student.find()
      .select('name rollNo department')
      .sort({ rollNo: 1 })
      .lean();
    
    return students;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createStudent,
  generateRollNumber,
  getAllStudents,
  getStudentById,
  getStudentCount,
  deleteStudentById,
  getStudentStats,
  getAllStudentsForExport
};
