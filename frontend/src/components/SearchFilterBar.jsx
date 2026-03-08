import React from 'react';
import './SearchFilterBar.css';

/**
 * SearchFilterBar Component
 * Provides search, department filter, and sorting controls
 * 
 * @param {Object} props
 * @param {string} props.searchTerm - Current search term
 * @param {Function} props.onSearchChange - Callback when search input changes
 * @param {string} props.selectedDepartment - Currently selected department
 * @param {Function} props.onDepartmentChange - Callback when department filter changes
 * @param {string} props.selectedSort - Currently selected sort option
 * @param {Function} props.onSortChange - Callback when sort option changes
 * @param {Function} props.onExport - Callback when export button is clicked
 * @param {boolean} props.exportLoading - Loading state for export
 * @returns {JSX.Element}
 */
function SearchFilterBar({
  searchTerm,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  selectedSort,
  onSortChange,
  onExport,
  exportLoading = false,
}) {
  return (
    <div className="search-filter-bar">
      {/* Search Input */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search by name or roll number..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Department Filter */}
      <div className="filter-container">
        <select
          value={selectedDepartment}
          onChange={(e) => onDepartmentChange(e.target.value)}
          className="filter-select"
        >
          <option value="">All Departments</option>
          <option value="CSE">Computer Science (CSE)</option>
          <option value="ECE">Electronics & Communication (ECE)</option>
          <option value="EEE">Electrical & Electronics (EEE)</option>
          <option value="MECH">Mechanical (MECH)</option>
          <option value="IT">Information Technology (IT)</option>
          <option value="CIVIL">Civil Engineering (CIVIL)</option>
        </select>
      </div>

      {/* Sort Dropdown */}
      <div className="sort-container">
        <select
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          <option value="">Sort By</option>
          <option value="name">Name (A-Z)</option>
          <option value="-name">Name (Z-A)</option>
          <option value="rollNo">Roll No (A-Z)</option>
          <option value="-rollNo">Roll No (Z-A)</option>
          <option value="department">Department (A-Z)</option>
          <option value="-department">Department (Z-A)</option>
        </select>
      </div>

      {/* Export Button */}
      <div className="export-container">
        <button
          onClick={onExport}
          className="export-button"
          disabled={exportLoading}
        >
          {exportLoading ? '📥 Exporting...' : '📥 Export CSV'}
        </button>
      </div>
    </div>
  );
}

export default SearchFilterBar;
