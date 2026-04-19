import React, { useState, useMemo } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import DepartmentPage from './pages/DepartmentPage';
import BookingForm from './components/BookingForm';
import BookingSummary from './components/BookingSummary';
import AdminDashboard from './components/AdminDashboard';
import { departmentEvents } from './data/events';

/**
 * Main App Component
 * Manages application state and navigation
 */
function App() {
  // State management
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showBookingSummary, setShowBookingSummary] = useState(false);
  const [bookingData, setBookingData] = useState(null);

  // Initialize events state with all department events flattened
  const initialEvents = useMemo(() => {
    return Object.values(departmentEvents).flat();
  }, []);

  const [events, setEvents] = useState(initialEvents);

  /**
   * Handle department selection from landing page
   */
  const handleSelectDepartment = (departmentName) => {
    setSelectedDepartment(departmentName);
    setCurrentPage('department');
  };

  /**
   * Handle back to landing page
   */
  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedDepartment(null);
  };

  /**
   * Handle event selection for booking
   */
  const handleSelectEventForBooking = (event) => {
    setSelectedEvent(event);
    setShowBookingForm(true);
  };

  /**
   * Handle booking form submission
   */
  const handleBookingSubmit = (booking, updatedEvents) => {
    setBookingData(booking);
    setShowBookingForm(false);
    setShowBookingSummary(true);
    setEvents(updatedEvents);
  };

  /**
   * Handle close booking summary
   */
  const handleCloseBookingSummary = () => {
    setShowBookingSummary(false);
    setBookingData(null);
    setSelectedEvent(null);
  };

  /**
   * Handle close booking form
   */
  const handleCloseBookingForm = () => {
    setShowBookingForm(false);
    setSelectedEvent(null);
  };

  /**
   * Handle navigation from navbar
   */
  const handleNavigation = (page) => {
    setCurrentPage(page);
    if (page === 'home') {
      setSelectedDepartment(null);
    }
  };

  // Get events for selected department
  const departmentEventsForDisplay = useMemo(() => {
    if (!selectedDepartment) return [];
    return events.filter(evt => evt.department === selectedDepartment);
  }, [selectedDepartment, events]);

  return (
    <div className="App">
      {/* Navigation Bar */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigation} />

      {/* Page Content */}
      <main className="main-content">
        {currentPage === 'home' && !selectedDepartment && (
          <LandingPage onSelectDepartment={handleSelectDepartment} />
        )}

        {currentPage === 'department' && selectedDepartment && (
          <DepartmentPage
            department={selectedDepartment}
            events={departmentEventsForDisplay}
            onSelectEvent={handleSelectEventForBooking}
            onBack={handleBackToHome}
          />
        )}

        {currentPage === 'admin' && (
          <AdminDashboard events={events} setEvents={setEvents} />
        )}
      </main>

      {/* Booking Form Modal */}
      {showBookingForm && selectedEvent && (
        <BookingForm
          event={selectedEvent}
          onSubmit={handleBookingSubmit}
          onCancel={handleCloseBookingForm}
          events={events}
          setEvents={setEvents}
        />
      )}

      {/* Booking Summary Modal */}
      {showBookingSummary && bookingData && (
        <BookingSummary
          booking={bookingData}
          onClose={handleCloseBookingSummary}
        />
      )}
    </div>
  );
}

export default App;
