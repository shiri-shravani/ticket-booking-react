import React from 'react';
import EventCard from '../components/EventCard';

/**
 * DepartmentPage Component
 * Displays all events for a selected department
 * @param {string} department - Name of the department
 * @param {Array} events - Array of events for the department
 * @param {Function} onSelectEvent - Callback when "Book Now" is clicked
 * @param {Function} onBack - Callback to go back to landing page
 */
const DepartmentPage = ({ department, events, onSelectEvent, onBack }) => {
  return (
    <div className="department-page">
      {/* Header Section */}
      <div className="department-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Departments
        </button>
        <h1 className="department-title">{department} Department Events</h1>
        <p className="department-subtitle">
          Total Events: {events.length} | Available Tickets: {events.reduce((total, evt) => total + evt.availableTickets, 0)}
        </p>
      </div>

      {/* Events Display */}
      <div className="events-container">
        {events.length === 0 ? (
          <div className="no-events-message">
            <p>No events available for this department at the moment.</p>
            <button className="back-btn secondary" onClick={onBack}>
              Go Back
            </button>
          </div>
        ) : (
          <div className="events-grid">
            {events.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onBookNow={onSelectEvent}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentPage;
