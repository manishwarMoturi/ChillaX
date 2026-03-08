import React, { useState } from 'react';
import './StudentTable.css';

/**
 * StudentTable Component
 * Displays students in a table with delete functionality
 * 
 * @param {Object} props
 * @param {Array} props.students - Array of student objects
 * @param {Function} props.onDelete - Callback when delete button is clicked
 * @param {boolean} props.deleteLoading - Loading state for delete operation
 * @returns {JSX.Element}
 */
function StudentTable({ students, onDelete, deleteLoading = false }) {
  const [deletingId, setDeletingId] = useState(null);

  // Handle delete with confirmation
  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete student "${student.name}" (${student.rollNo})?`
    );

    if (confirmed) {
      setDeletingId(student._id);
      await onDelete(student._id);
      setDeletingId(null);
    }
  };

  return (
    <div className="table-container">
      <table className="student-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student._id} className="table-row">
              <td>{index + 1}</td>
              <td className="student-name">{student.name}</td>
              <td className="student-rollno">{student.rollNo}</td>
              <td>
                <span className="department-badge">{student.department}</span>
              </td>
              <td>
                <button
                  onClick={() => handleDelete(student)}
                  className="delete-button"
                  disabled={deleteLoading && deletingId === student._id}
                >
                  {deleteLoading && deletingId === student._id ? (
                    '⏳ Deleting...'
                  ) : (
                    '🗑️ Delete'
                  )}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
