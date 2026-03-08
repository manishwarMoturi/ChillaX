import React, { useState } from 'react';
import './StudentForm.css';

/**
 * StudentForm Component
 * Form for adding new students with validation
 * Supports both manual and auto-generate roll number modes
 * 
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback function when form is submitted
 * @param {boolean} props.loading - Loading state while submitting
 * @returns {JSX.Element}
 */
function StudentForm({ onSubmit, loading = false }) {
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    department: '',
    rollNoMode: 'manual', // 'manual' or 'auto'
    joiningYear: new Date().getFullYear().toString(),
    curriculum: 'R23',
  });

  const [errors, setErrors] = useState({});

  // Generate preview of auto-generated roll number format
  const getAutoRollNoPreview = () => {
    if (formData.rollNoMode !== 'auto' || !formData.department) return '';
    const yearSuffix = formData.joiningYear.toString().slice(-2);
    return `${yearSuffix}${formData.curriculum}${formData.department}XXX`;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle roll number mode change
  const handleModeChange = (mode) => {
    setFormData(prev => ({
      ...prev,
      rollNoMode: mode
    }));
    
    // Clear relevant errors
    setErrors({});
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      newErrors.name = 'Name can only contain letters and spaces';
    }

    // Department validation
    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    // Mode-specific validation
    if (formData.rollNoMode === 'manual') {
      // Manual mode: Roll Number validation
      if (!formData.rollNo.trim()) {
        newErrors.rollNo = 'Roll Number is required';
      } else if (formData.rollNo.trim().length < 3) {
        newErrors.rollNo = 'Roll Number must be at least 3 characters';
      }
    } else {
      // Auto mode: Validate year, curriculum
      if (!formData.joiningYear) {
        newErrors.joiningYear = 'Joining year is required';
      }
      if (!formData.curriculum) {
        newErrors.curriculum = 'Curriculum is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      return;
    }

    // Prepare data based on mode
    let submitData = {
      name: formData.name,
      department: formData.department,
      rollNoMode: formData.rollNoMode,
    };

    if (formData.rollNoMode === 'manual') {
      submitData.rollNo = formData.rollNo;
    } else {
      submitData.joiningYear = formData.joiningYear;
      submitData.curriculum = formData.curriculum;
    }

    // Call parent onSubmit callback
    const success = await onSubmit(submitData);

    // Clear form if successful
    if (success) {
      setFormData({
        name: '',
        rollNo: '',
        department: '',
        rollNoMode: 'manual',
        joiningYear: new Date().getFullYear().toString(),
        curriculum: 'R23',
      });
      setErrors({});
    }
  };

  return (
    <div className="student-form-container">
      <h2 className="form-title">➕ Add New Student</h2>
      
      <form onSubmit={handleSubmit} className="student-form">
        {/* Name Field */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Student Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`form-input ${errors.name ? 'form-input-error' : ''}`}
            placeholder="Enter student name"
            disabled={loading}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        {/* Roll Number Mode Selection */}
        <div className="form-group">
          <label className="form-label">
            Roll Number Mode <span className="required">*</span>
          </label>
          <div className="mode-selector">
            <button
              type="button"
              className={`mode-button ${formData.rollNoMode === 'manual' ? 'active' : ''}`}
              onClick={() => handleModeChange('manual')}
              disabled={loading}
            >
              📝 Manual Entry
            </button>
            <button
              type="button"
              className={`mode-button ${formData.rollNoMode === 'auto' ? 'active' : ''}`}
              onClick={() => handleModeChange('auto')}
              disabled={loading}
            >
              🤖 Auto Generate
            </button>
          </div>
        </div>

        {/* Conditional Fields Based on Mode */}
        {formData.rollNoMode === 'manual' ? (
          /* Manual Mode: Roll Number Field */
          <div className="form-group">
            <label htmlFor="rollNo" className="form-label">
              Roll Number <span className="required">*</span>
            </label>
            <input
              type="text"
              id="rollNo"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              className={`form-input ${errors.rollNo ? 'form-input-error' : ''}`}
              placeholder="e.g., 24R23CSE001"
              disabled={loading}
            />
            {errors.rollNo && <span className="error-message">{errors.rollNo}</span>}
          </div>
        ) : (
          /* Auto Mode: Year, Curriculum, Branch */
          <>
            <div className="form-group">
              <label htmlFor="joiningYear" className="form-label">
                Joining Year <span className="required">*</span>
              </label>
              <select
                id="joiningYear"
                name="joiningYear"
                value={formData.joiningYear}
                onChange={handleChange}
                className={`form-input ${errors.joiningYear ? 'form-input-error' : ''}`}
                disabled={loading}
              >
                {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              {errors.joiningYear && <span className="error-message">{errors.joiningYear}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="curriculum" className="form-label">
                Curriculum <span className="required">*</span>
              </label>
              <select
                id="curriculum"
                name="curriculum"
                value={formData.curriculum}
                onChange={handleChange}
                className={`form-input ${errors.curriculum ? 'form-input-error' : ''}`}
                disabled={loading}
              >
                <option value="R23">R23</option>
                <option value="R22">R22</option>
                <option value="R18">R18</option>
                <option value="R16">R16</option>
              </select>
              {errors.curriculum && <span className="error-message">{errors.curriculum}</span>}
            </div>

            {/* Preview of generated roll number format */}
            <div className="roll-preview">
              <small>
                <strong>Format Preview:</strong> {getAutoRollNoPreview()}
                <br />
                <em>(XXX will be replaced with auto-generated sequence number)</em>
              </small>
            </div>
          </>
        )}

        {/* Department Field */}
        <div className="form-group">
          <label htmlFor="department" className="form-label">
            Department <span className="required">*</span>
          </label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={`form-input ${errors.department ? 'form-input-error' : ''}`}
            disabled={loading}
          >
            <option value="">Select Department</option>
            <option value="CSE">Computer Science (CSE)</option>
            <option value="ECE">Electronics & Communication (ECE)</option>
            <option value="EEE">Electrical & Electronics (EEE)</option>
            <option value="MECH">Mechanical (MECH)</option>
            <option value="IT">Information Technology (IT)</option>
            <option value="CIVIL">Civil Engineering (CIVIL)</option>
          </select>
          {errors.department && <span className="error-message">{errors.department}</span>}
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="submit-button"
          disabled={loading}
        >
          {loading ? 'Adding Student...' : 'Add Student'}
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
