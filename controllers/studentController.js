const { validationResult } = require('express-validator');
const studentService = require('../services/studentService');
const { successResponse, errorResponse } = require('../utils/responseHandler');

/**
 * Create a new student
 * POST /api/students
 * Supports both manual and auto-generate roll number modes
 */
const createStudent = async (req, res, next) => {
  try {
    // Validation errors check
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, 400, 'Validation failed', errors.array());
    }

    // Extract all fields (supports both manual and auto modes)
    const { name, department, rollNoMode, rollNo, joiningYear, curriculum, branchCode } = req.body;

    const student = await studentService.createStudent({
      name,
      department,
      rollNoMode: rollNoMode || 'manual', // Default to manual if not specified
      rollNo,
      joiningYear,
      curriculum,
      branchCode
    });

    return successResponse(res, 201, 'Student created successfully', student);
  } catch (error) {
    if (error.message.includes('already exists')) {
      return errorResponse(res, 409, error.message);
    }
    if (error.message.includes('Failed to generate roll number')) {
      return errorResponse(res, 500, error.message);
    }
    next(error);
  }
};

/**
 * Get all students with search, filter, pagination, and sorting
 * GET /api/students?search=&department=&page=&limit=&sort=
 */
const getAllStudents = async (req, res, next) => {
  try {
    const { search, department, page, limit, sort } = req.query;
    
    const result = await studentService.getAllStudents({
      search,
      department,
      page,
      limit,
      sort
    });

    return successResponse(res, 200, 'Students retrieved successfully', {
      students: result.students,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get student by ID
 * GET /api/students/:id
 */
const getStudentById = async (req, res, next) => {
  try {
    const student = await studentService.getStudentById(req.params.id);
    return successResponse(res, 200, 'Student retrieved successfully', student);
  } catch (error) {
    if (error.message === 'Student not found') {
      return errorResponse(res, 404, error.message);
    }
    next(error);
  }
};

/**
 * Delete student by ID
 * DELETE /api/students/:id
 */
const deleteStudent = async (req, res, next) => {
  try {
    const student = await studentService.deleteStudentById(req.params.id);
    return successResponse(res, 200, 'Student deleted successfully', student);
  } catch (error) {
    if (error.message === 'Student not found') {
      return errorResponse(res, 404, error.message);
    }
    if (error.name === 'CastError') {
      return errorResponse(res, 400, 'Invalid student ID format');
    }
    next(error);
  }
};

/**
 * Get student statistics
 * GET /api/students/stats
 */
const getStudentStats = async (req, res, next) => {
  try {
    const stats = await studentService.getStudentStats();
    return successResponse(res, 200, 'Student statistics retrieved successfully', stats);
  } catch (error) {
    next(error);
  }
};

/**
 * Export students to CSV
 * GET /api/students/export
 */
const exportStudentsCSV = async (req, res, next) => {
  try {
    const { Parser } = require('json2csv');
    const students = await studentService.getAllStudentsForExport();
    
    // Define CSV fields
    const fields = [
      { label: 'Name', value: 'name' },
      { label: 'Roll Number', value: 'rollNo' },
      { label: 'Department', value: 'department' }
    ];
    
    // Convert to CSV
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(students);
    
    // Set headers for file download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=students.csv');
    
    return res.status(200).send(csv);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  deleteStudent,
  getStudentStats,
  exportStudentsCSV
};
