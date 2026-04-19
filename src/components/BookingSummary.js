import React from 'react';

/**
 * BookingSummary Component
 * Displays booking confirmation and summary after successful booking
 * @param {Object} booking - Booking details (name, email, eventName, ticketsBooked, totalAmount)
 * @param {Function} onClose - Callback to close the summary
 */
const BookingSummary = ({ booking, onClose }) => {
  return (
    <div className="summary-overlay">
      <div className="summary-modal">
        <div className="summary-header">
          <h2>✅ Booking Confirmed!</h2>
        </div>
        
        <div className="summary-content">
          <div className="summary-row">
            <span className="summary-label">Name:</span>
            <span className="summary-value">{booking.name}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Email:</span>
            <span className="summary-value">{booking.email}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Event:</span>
            <span className="summary-value">{booking.eventName}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Department:</span>
            <span className="summary-value">{booking.department}</span>
          </div>
          <div className="summary-row">
            <span className="summary-label">Tickets Booked:</span>
            <span className="summary-value">{booking.ticketsBooked}</span>
          </div>
          <div className="summary-row total">
            <span className="summary-label">Total Amount:</span>
            <span className="summary-value">₹{booking.totalAmount}</span>
          </div>
        </div>
        
        <div className="summary-footer">
          <p className="confirmation-text">
            A confirmation email has been sent to {booking.email}
          </p>
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
