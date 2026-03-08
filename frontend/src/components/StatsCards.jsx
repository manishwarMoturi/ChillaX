import React from 'react';
import './StatsCards.css';

/**
 * StatsCards Component
 * Displays student statistics in card format
 * Shows total count and department-wise breakdown
 * 
 * @param {Object} props
 * @param {Object} props.stats - Statistics data from API
 * @param {number} props.stats.totalStudents - Total number of students
 * @param {Object} props.stats.byDepartment - Department-wise student counts
 * @returns {JSX.Element}
 */
function StatsCards({ stats }) {
  if (!stats) {
    return null;
  }

  const { totalStudents, byDepartment } = stats;

  // Get top departments (sorted by count, limit to top 5)
  const departmentEntries = Object.entries(byDepartment || {})
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="stats-cards-container">
      {/* Total Students Card */}
      <div className="stat-card stat-card-primary">
        <div className="stat-icon">👥</div>
        <div className="stat-content">
          <h3 className="stat-label">Total Students</h3>
          <p className="stat-value">{totalStudents || 0}</p>
        </div>
      </div>

      {/* Departments Card */}
      <div className="stat-card stat-card-secondary">
        <div className="stat-icon">🏫</div>
        <div className="stat-content">
          <h3 className="stat-label">Departments</h3>
          <p className="stat-value">{Object.keys(byDepartment || {}).length}</p>
        </div>
      </div>

      {/* Department Breakdown Cards */}
      {departmentEntries.map(([department, count]) => (
        <div key={department} className="stat-card stat-card-department">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3 className="stat-label">{department}</h3>
            <p className="stat-value">{count}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
