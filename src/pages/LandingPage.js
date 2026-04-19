import React from 'react';
import { departments } from '../data/events';

/**
 * LandingPage Component
 * Displays the main landing page with department selection
 * @param {Function} onSelectDepartment - Callback when a department is selected
 */
const LandingPage = ({ onSelectDepartment }) => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">🎉 Welcome to TechFest 2026</h1>
          <p className="hero-subtitle">
            Explore and book tickets for exciting technical events across all departments
          </p>
          <p className="hero-description">
            Join us for workshops, seminars, and masterclasses led by industry experts!
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-content">
          <h2>About TechFest 2026</h2>
          <p>
            TechFest 2026 is a grand celebration of technology and innovation where students
            from different engineering disciplines come together to share knowledge, explore
            cutting-edge technologies, and network with industry professionals.
          </p>
          <div className="about-features">
            <div className="feature">
              <span className="feature-icon">💡</span>
              <h3>Innovative Workshops</h3>
              <p>Learn from experts in various technical domains</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🌐</span>
              <h3>Networking Opportunities</h3>
              <p>Connect with professionals and fellow students</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🏆</span>
              <h3>Industry Experts</h3>
              <p>Gain insights from industry leaders</p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments-section">
        <div className="departments-container">
          <h2>Select Your Department</h2>
          <p className="section-subtitle">
            Click on a department to explore its events
          </p>

          <div className="departments-grid">
            {departments.map(dept => (
              <div
                key={dept.name}
                className="department-card"
                style={{ backgroundColor: `${dept.color}20`, borderLeft: `5px solid ${dept.color}` }}
                onClick={() => onSelectDepartment(dept.name)}
              >
                <div className="dept-icon">
                  {dept.name === 'ECE' && '⚡'}
                  {dept.name === 'CSE' && '💻'}
                  {dept.name === 'EEE' && '🔌'}
                  {dept.name === 'Mechanical' && '⚙️'}
                  {dept.name === 'Chemical' && '🧪'}
                </div>
                <h3>{dept.name}</h3>
                <p className="dept-description">
                  {dept.name === 'ECE' && 'Electronics & Communication'}
                  {dept.name === 'CSE' && 'Computer Science & Engineering'}
                  {dept.name === 'EEE' && 'Electrical & Electronics'}
                  {dept.name === 'Mechanical' && 'Mechanical Engineering'}
                  {dept.name === 'Chemical' && 'Chemical Engineering'}
                </p>
                <button className="explore-btn">Explore Events →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="landing-footer">
        <p>&copy; 2026 TechFest. All rights reserved.</p>
        <p>For more information, visit our department offices or contact the student council.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
