import React from 'react';
import './EmptyState.css';

/**
 * EmptyState Component
 * Displays a friendly message when no data is available
 * 
 * @param {Object} props
 * @param {string} props.message - Message to display (default: "No students found")
 * @param {string} props.icon - Optional icon/emoji to display
 * @param {string} props.description - Optional description text
 * @returns {JSX.Element}
 */
function EmptyState({ 
  message = 'No students found', 
  icon = '📚',
  description = 'Try adjusting your search or filters'
}) {
  return (
    <div className="empty-state-container">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-message">{message}</h3>
      <p className="empty-state-description">{description}</p>
    </div>
  );
}

export default EmptyState;
