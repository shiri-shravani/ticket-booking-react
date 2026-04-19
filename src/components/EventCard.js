import React from 'react';

/**
 * EventCard Component
 * Displays individual event information in a card format
 * @param {Object} event - Event object containing all event details
 * @param {Function} onBookNow - Callback function when "Book Now" button is clicked
 */
const EventCard = ({ event, onBookNow }) => {
  return (
    <div className="event-card">
      <div className="event-header">
        <h3 className="event-name">{event.name}</h3>
        <span className="event-department">{event.department}</span>
      </div>
      
      <div className="event-details">
        <div className="event-detail-row">
          <span className="detail-label">📅 Date:</span>
          <span className="detail-value">{event.date}</span>
        </div>
        <div className="event-detail-row">
          <span className="detail-label">⏰ Time:</span>
          <span className="detail-value">{event.time}</span>
        </div>
        <div className="event-detail-row">
          <span className="detail-label">📍 Venue:</span>
          <span className="detail-value">{event.venue}</span>
        </div>
        <div className="event-detail-row">
          <span className="detail-label">💰 Price:</span>
          <span className="detail-value">₹{event.price}</span>
        </div>
        <div className="event-detail-row">
          <span className="detail-label">🎫 Available:</span>
          <span className={`detail-value ${event.availableTickets === 0 ? 'soldout' : ''}`}>
            {event.availableTickets > 0 ? event.availableTickets : 'Sold Out'}
          </span>
        </div>
      </div>
      
      <button
        className="book-btn"
        onClick={() => onBookNow(event)}
        disabled={event.availableTickets === 0}
      >
        {event.availableTickets > 0 ? 'Book Now' : 'Sold Out'}
      </button>
    </div>
  );
};

export default EventCard;
