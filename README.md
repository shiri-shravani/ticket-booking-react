# TechFest 2024 - Ticket Booking Web App

A complete, production-ready React JS web application for booking tickets for internal department events.

## Project Overview

This is a comprehensive ticket booking system for **TechFest 2026** with the following features:

- **Landing Page**: Browse departments and events
- **Department Pages**: View all events for a specific department
- **Ticket Booking Form**: Book tickets with validation
- **Booking Confirmation**: Summary of booked tickets
- **Admin Dashboard**: Add and manage events

## Features Implemented

### 1. Landing Page
- Display "TechFest 2026" branding
- Show list of all departments (ECE, CSE, EEE, Mechanical, Chemical)
- Click departments to navigate to events page
- Beautiful hero section and feature highlights

### 2. Department Event Pages
- Display multiple events in card format
- Each event card shows:
  - Event name
  - Department name
  - Date & time
  - Venue
  - Ticket price
  - Available tickets
  - "Book Now" button (disabled if sold out)

### 3. Booking Form with Validation
**Input Fields:**
- Name (required, minimum 2 characters)
- Email (required, valid format)
- Number of tickets (required, positive, cannot exceed available)

**Features:**
- Real-time error messages
- Form reset button
- Total amount calculation
- Dynamic ticket limit validation
- Cancel booking option

### 4. Booking Confirmation
- Success modal with booking details
- Shows:
  - Customer name
  - Email confirmation
  - Event details
  - Number of tickets
  - Total amount
- Automatic ticket count reduction

### 5. Admin Dashboard
- **Add New Event** form with:
  - Event name
  - Department (dropdown)
  - Date
  - Time
  - Venue
  - Ticket price
  - Initial ticket count
  
- **Events Management** table with:
  - View all events
  - Edit ticket availability
  - Delete events
  - Success notifications

## Tech Stack

- **React 18**: Functional components with hooks
- **JSX**: For UI templating
- **useState Hook**: State management
- **Event Handling**: Form submissions and user interactions
- **Conditional Rendering**: Dynamic UI based on state
- **CSS**: Simple, clean styling (no external UI libraries)
- **React Scripts**: For build and dev server

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation Steps

1. Clone or extract the project folder
   ```bash
   cd event-booking
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start the development server
   ```bash
   npm start
   ```

4. Open your browser
   ```
   http://localhost:3000
   ```

## Folder Structure

```
event-booking/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Navigation bar component
│   │   ├── EventCard.js         # Individual event card
│   │   ├── BookingForm.js       # Ticket booking form
│   │   ├── BookingSummary.js    # Booking confirmation
│   │   └── AdminDashboard.js    # Admin panel
│   ├── pages/
│   │   ├── LandingPage.js       # Home page
│   │   └── DepartmentPage.js    # Department events page
│   ├── data/
│   │   └── events.js            # Sample event data
│   ├── App.js                   # Main app component
│   ├── App.css                  # Styling
│   ├── index.js                 # Entry point
│   └── index.css                # Global styles
├── package.json
└── README.md
```

## Usage Guide

### User Flow

1. **Landing Page**: Start by selecting a department
2. **Department Page**: View events for selected department
3. **Booking**: Click "Book Now" on any event
4. **Form Submission**: Enter details and book tickets
5. **Confirmation**: View booking summary

### Admin Flow

1. **Navigate to Admin**: Click "Admin" button in navbar
2. **Add Event**: Fill event form and click "Add Event"
3. **Manage Events**: Edit ticket counts or delete events

## Available Scripts

### `npm start`
Runs the app in development mode. Opens [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

## Sample Data

The app comes with pre-loaded sample events for all departments:

- **ECE**: IoT & Smart Devices Workshop, Embedded Systems Masterclass
- **CSE**: Cloud Computing Workshop, AI & Machine Learning Seminar
- **EEE**: Power Systems Innovation, Renewable Energy Solutions
- **Mechanical**: Robotics & Automation, 3D Design & Additive Manufacturing
- **Chemical**: Green Chemistry Innovations, Biochemical Processing Workshop

## Key Components

### App.js
- Main component managing application state
- Handles navigation between pages
- Manages booking form and summary modals
- Contains events state

### Navbar.js
- Navigation bar with links to Home and Admin
- Highlights current page

### EventCard.js
- Displays individual event details
- Shows availability status
- "Book Now" button with disabled state for sold-out events

### BookingForm.js
- Comprehensive form with validation
- Email format validation
- Ticket count validation against availability
- Error message display
- Total amount calculation

### BookingSummary.js
- Modal showing booking confirmation
- Displays all booking details
- Confirmation message

### AdminDashboard.js
- Add new events form
- Events management table
- Edit and delete functionality
- Success notifications

### LandingPage.js
- Hero section
- About section with features
- Department selection grid
- Footer

### DepartmentPage.js
- Department header with stats
- Events grid layout
- Back to home navigation

## Validation Rules

1. **Name**: Required, minimum 2 characters
2. **Email**: Required, valid email format (must contain @ and .)
3. **Tickets**: Required, positive number, cannot exceed available tickets

## Styling Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Gradients**: Modern gradient backgrounds
- **Shadows**: Subtle box shadows for depth
- **Hover Effects**: Interactive button feedback
- **Color Scheme**: Purple/Blue gradient with accent colors
- **Card-based Layout**: Clean, organized UI

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Errors & Troubleshooting

### Issue: Dependencies not installing
**Solution**: Clear npm cache and try again
```bash
npm cache clean --force
npm install
```

### Issue: Port 3000 already in use
**Solution**: Kill the process or use a different port
```bash
# Or change port in command
PORT=3001 npm start
```

### Issue: Module not found
**Solution**: Make sure all files are in correct locations as per folder structure

## Future Enhancements

- Add backend API integration
- User authentication
- Payment gateway integration
- Email confirmation
- Event search and filter
- User dashboard to view bookings
- Cancellation functionality
- Seat selection
- Multiple event categories

## License

This project is created for educational purposes.

## Support

For any issues or questions, please refer to the component documentation in the code files.

---

**Created with ❤️ for TechFest 2026**
