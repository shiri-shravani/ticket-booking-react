import React, { useState } from 'react';

/**
 * BookingForm Component
 * Displays booking form with validation for ticket booking
 * @param {Object} event - Event object to book tickets for
 * @param {Function} onSubmit - Callback function when form is submitted
 * @param {Function} onCancel - Callback function to cancel booking
 * @param {Function} onAvailableTicketsUpdate - Updates available tickets in parent
 */
const BookingForm = ({ event, onSubmit, onCancel, events, setEvents }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    numberOfTickets: 1
  });

  // Error state
  const [errors, setErrors] = useState({});

  /**
   * Validate form data
   * @returns {boolean} true if form is valid, false otherwise
   */
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // Number of tickets validation
    const numTickets = parseInt(formData.numberOfTickets, 10);
    if (!formData.numberOfTickets) {
      newErrors.numberOfTickets = 'Number of tickets is required';
    } else if (numTickets <= 0) {
      newErrors.numberOfTickets = 'Tickets must be a positive number';
    } else if (numTickets > event.availableTickets) {
      newErrors.numberOfTickets = `Cannot exceed available tickets (${event.availableTickets})`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle input change
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Calculate total amount
    const totalAmount = event.price * parseInt(formData.numberOfTickets, 10);

    // Create booking object
    const booking = {
      name: formData.name,
      email: formData.email,
      eventName: event.name,
      department: event.department,
      ticketsBooked: parseInt(formData.numberOfTickets, 10),
      totalAmount: totalAmount,
      eventId: event.id
    };

    // Update available tickets in the events
    const updatedEvents = events.map(evt => {
      if (evt.id === event.id) {
        return {
          ...evt,
          availableTickets: evt.availableTickets - parseInt(formData.numberOfTickets, 10)
        };
      }
      return evt;
    });

    // Call submit callback
    onSubmit(booking, updatedEvents);
  };

  /**
   * Handle reset button
   */
  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      numberOfTickets: 1
    });
    setErrors({});
  };

  return (
    <div className="booking-form-overlay">
      <div className="booking-form-modal">
        <div className="form-header">
          <h2>Book Tickets</h2>
          <p className="event-title-mini">{event.name}</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className={errors.name ? 'input-error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {/* Event Details (Display only) */}
          <div className="form-group">
            <label>Event Details</label>
            <div className="event-info-box">
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Time:</strong> {event.time}</p>
              <p><strong>Venue:</strong> {event.venue}</p>
              <p><strong>Price per ticket:</strong> ₹{event.price}</p>
              <p><strong>Available tickets:</strong> {event.availableTickets}</p>
            </div>
          </div>

          {/* Number of Tickets Field */}
          <div className="form-group">
            <label htmlFor="numberOfTickets">Number of Tickets *</label>
            <input
              type="number"
              id="numberOfTickets"
              name="numberOfTickets"
              value={formData.numberOfTickets}
              onChange={handleInputChange}
              min="1"
              max={event.availableTickets}
              className={errors.numberOfTickets ? 'input-error' : ''}
            />
            {errors.numberOfTickets && (
              <span className="error-message">{errors.numberOfTickets}</span>
            )}
          </div>

          {/* Total Amount Display */}
          <div className="form-group total-amount">
            <label>Total Amount</label>
            <div className="amount-display">
              ₹{event.price * (parseInt(formData.numberOfTickets, 10) || 0)}
            </div>
          </div>

          {/* Form Buttons */}
          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              Confirm Booking
            </button>
            <button type="button" className="reset-btn" onClick={handleReset}>
              Reset
            </button>
            <button type="button" className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
