import React from 'react';
import './Loader.css';

/**
 * Loader Component
 * Displays a loading spinner while data is being fetched
 * 
 * @param {Object} props
 * @param {string} props.message - Optional loading message (default: "Loading...")
 * @returns {JSX.Element}
 */
function Loader({ message = 'Loading...' }) {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <p className="loader-message">{message}</p>
    </div>
  );
}

export default Loader;
