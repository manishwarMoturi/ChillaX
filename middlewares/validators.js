const { body, validationResult } = require('express-validator');

/**
 * Validation rules for creating a student
 * Enhanced with trim, escape, and strict length checks
 * Supports both manual and auto-generate roll number modes
 */
const validateCreateStudent = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces')
    .escape(),
  
  body('department')
    .trim()
    .notEmpty()
    .withMessage('Department is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Department must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s&.-]+$/)
    .withMessage('Department can only contain letters, spaces, ampersands, dots, and hyphens')
    .escape(),
  
  // Roll number mode validation
  body('rollNoMode')
    .optional()
    .trim()
    .isIn(['manual', 'auto'])
    .withMessage('Roll number mode must be either "manual" or "auto"'),
  
  // Custom validation based on mode
  body().custom((value, { req }) => {
    const mode = req.body.rollNoMode || 'manual';
    
    if (mode === 'manual') {
      // Manual mode: require rollNo
      if (!req.body.rollNo || !req.body.rollNo.trim()) {
        throw new Error('Roll number is required in manual mode');
      }
      if (req.body.rollNo.trim().length < 1 || req.body.rollNo.trim().length > 50) {
        throw new Error('Roll number must be between 1 and 50 characters');
      }
      if (!/^[a-zA-Z0-9-]+$/.test(req.body.rollNo.trim())) {
        throw new Error('Roll number can only contain letters, numbers, and hyphens');
      }
    } else if (mode === 'auto') {
      // Auto mode: require joiningYear, curriculum, branchCode
      if (!req.body.joiningYear || !req.body.joiningYear.trim()) {
        throw new Error('Joining year is required in auto mode');
      }
      if (!/^(20)\d{2}$/.test(req.body.joiningYear.trim())) {
        throw new Error('Joining year must be a valid 4-digit year (e.g., 2024)');
      }
      const currentYear = new Date().getFullYear();
      const joiningYear = parseInt(req.body.joiningYear.trim(), 10);
      if (joiningYear > currentYear) {
        throw new Error(`Joining year cannot be greater than ${currentYear}`);
      }
      
      if (!req.body.curriculum || !req.body.curriculum.trim()) {
        throw new Error('Curriculum is required in auto mode');
      }
      if (!/^R\d{2}$/.test(req.body.curriculum.trim())) {
        throw new Error('Curriculum must be in format R18, R22, R23, etc.');
      }
    }
    
    return true;
  })
];

module.exports = {
  validateCreateStudent
};
