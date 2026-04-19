import React from 'react';

/**
 * Navbar Component
 * Displays navigation bar with app title and navigation buttons
 */
const Navbar = ({ currentPage, onNavigate }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-title">
          <h1>🎉 TechFest 2026 - Ticket Booking</h1>
        </div>
        <div className="navbar-buttons">
          <button
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Home
          </button>
          <button
            className={`nav-btn ${currentPage === 'admin' ? 'active' : ''}`}
            onClick={() => onNavigate('admin')}
          >
            Admin
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
