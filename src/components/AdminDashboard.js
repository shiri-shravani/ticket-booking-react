import React, { useState } from 'react';

/**
 * AdminDashboard Component
 * Allows admin to add new events and manage existing events
 * @param {Array} events - Array of all events
 * @param {Function} setEvents - Function to update events
 */
const AdminDashboard = ({ events, setEvents }) => {
  // Form state for adding new event
  const [newEvent, setNewEvent] = useState({
    name: '',
    department: 'ECE',
    date: '',
    time: '10:00 AM',
    venue: '',
    price: '',
    ticketCount: ''
  });

  // Error state
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [editingEventId, setEditingEventId] = useState(null);
  const [editingTickets, setEditingTickets] = useState('');

  const departments = ['ECE', 'CSE', 'EEE', 'Mechanical', 'Chemical'];

  /**
   * Validate new event form
   */
  const validateEventForm = () => {
    const newErrors = {};

    if (!newEvent.name.trim()) {
      newErrors.name = 'Event name is required';
    }

    if (!newEvent.date) {
      newErrors.date = 'Date is required';
    }

    if (!newEvent.venue.trim()) {
      newErrors.venue = 'Venue is required';
    }

    if (!newEvent.price || parseFloat(newEvent.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    if (!newEvent.ticketCount || parseInt(newEvent.ticketCount, 10) <= 0) {
      newErrors.ticketCount = 'Ticket count must be a positive number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle input change for new event form
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({
      ...newEvent,
      [name]: value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  /**
   * Handle adding new event
   */
  const handleAddEvent = (e) => {
    e.preventDefault();

    if (!validateEventForm()) {
      return;
    }

    // Create new event object
    const eventToAdd = {
      id: Math.max(...events.map(e => e.id), 0) + 1,
      name: newEvent.name,
      department: newEvent.department,
      date: newEvent.date,
      time: newEvent.time,
      venue: newEvent.venue,
      price: parseFloat(newEvent.price),
      availableTickets: parseInt(newEvent.ticketCount, 10)
    };

    // Add event to events array
    setEvents([...events, eventToAdd]);

    // Reset form
    setNewEvent({
      name: '',
      department: 'ECE',
      date: '',
      time: '10:00 AM',
      venue: '',
      price: '',
      ticketCount: ''
    });

    setSuccessMessage('Event added successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  /**
   * Handle updating event ticket availability
   */
  const handleUpdateTickets = (eventId, newTicketCount) => {
    if (parseInt(newTicketCount, 10) < 0) {
      alert('Ticket count cannot be negative');
      return;
    }

    const updatedEvents = events.map(event =>
      event.id === eventId
        ? { ...event, availableTickets: parseInt(newTicketCount, 10) }
        : event
    );

    setEvents(updatedEvents);
    setEditingEventId(null);
    setEditingTickets('');
    setSuccessMessage('Tickets updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  /**
   * Handle deleting event
   */
  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      const updatedEvents = events.filter(event => event.id !== eventId);
      setEvents(updatedEvents);
      setSuccessMessage('Event deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-container">
        <h1>Admin Dashboard</h1>
        <p className="admin-subtitle">Manage events and ticket availability</p>

        {/* Success Message */}
        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        {/* Add New Event Section */}
        <div className="add-event-section">
          <h2>Add New Event</h2>
          <form onSubmit={handleAddEvent} className="add-event-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Event Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={newEvent.name}
                  onChange={handleInputChange}
                  placeholder="Enter event name"
                  className={errors.name ? 'input-error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="department">Department *</label>
                <select
                  id="department"
                  name="department"
                  value={newEvent.department}
                  onChange={handleInputChange}
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={newEvent.date}
                  onChange={handleInputChange}
                  className={errors.date ? 'input-error' : ''}
                />
                {errors.date && <span className="error-message">{errors.date}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="time">Time *</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={newEvent.time}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="venue">Venue *</label>
                <input
                  type="text"
                  id="venue"
                  name="venue"
                  value={newEvent.venue}
                  onChange={handleInputChange}
                  placeholder="Enter venue"
                  className={errors.venue ? 'input-error' : ''}
                />
                {errors.venue && <span className="error-message">{errors.venue}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="price">Price (₹) *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={newEvent.price}
                  onChange={handleInputChange}
                  placeholder="Enter ticket price"
                  min="0"
                  step="10"
                  className={errors.price ? 'input-error' : ''}
                />
                {errors.price && <span className="error-message">{errors.price}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="ticketCount">Total Tickets *</label>
                <input
                  type="number"
                  id="ticketCount"
                  name="ticketCount"
                  value={newEvent.ticketCount}
                  onChange={handleInputChange}
                  placeholder="Enter ticket count"
                  min="1"
                  className={errors.ticketCount ? 'input-error' : ''}
                />
                {errors.ticketCount && (
                  <span className="error-message">{errors.ticketCount}</span>
                )}
              </div>
            </div>

            <button type="submit" className="add-event-btn">
              + Add Event
            </button>
          </form>
        </div>

        {/* Events List Section */}
        <div className="events-list-section">
          <h2>Current Events ({events.length})</h2>
          
          {events.length === 0 ? (
            <p className="no-events">No events added yet.</p>
          ) : (
            <div className="events-table">
              <table>
                <thead>
                  <tr>
                    <th>Event Name</th>
                    <th>Department</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Venue</th>
                    <th>Price</th>
                    <th>Available</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map(event => (
                    <tr key={event.id}>
                      <td>{event.name}</td>
                      <td>{event.department}</td>
                      <td>{event.date}</td>
                      <td>{event.time}</td>
                      <td>{event.venue}</td>
                      <td>₹{event.price}</td>
                      <td>
                        {editingEventId === event.id ? (
                          <input
                            type="number"
                            value={editingTickets}
                            onChange={(e) => setEditingTickets(e.target.value)}
                            min="0"
                            className="edit-tickets-input"
                          />
                        ) : (
                          <span>{event.availableTickets}</span>
                        )}
                      </td>
                      <td className="actions">
                        {editingEventId === event.id ? (
                          <>
                            <button
                              className="confirm-btn"
                              onClick={() =>
                                handleUpdateTickets(event.id, editingTickets)
                              }
                            >
                              Save
                            </button>
                            <button
                              className="cancel-btn"
                              onClick={() => {
                                setEditingEventId(null);
                                setEditingTickets('');
                              }}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="edit-btn"
                              onClick={() => {
                                setEditingEventId(event.id);
                                setEditingTickets(event.availableTickets.toString());
                              }}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-btn"
                              onClick={() => handleDeleteEvent(event.id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
