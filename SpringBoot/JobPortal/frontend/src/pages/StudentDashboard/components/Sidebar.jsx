import React from "react";
import { NavLink } from "react-router-dom";

const SSidebar = () => {
  return (
    <aside className="student-sidebar">

      {/* Logo */}

      <div className="student-logo">

        <div className="student-logo-box">
          <span>S</span>
        </div>

        <div className="student-logo-text">
          Career<span>Hub</span>
        </div>

      </div>


      {/* Main Menu */}

      <div className="student-section-title">
        MAIN MENU
      </div>


      <nav className="student-sidebar-menu">

        <NavLink to="/stud-dashboard">
          <span className="student-menu-icon">📊</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/stud-profile">
          <span className="student-menu-icon">👤</span>
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/stud-jobs">
          <span className="student-menu-icon">💼</span>
          <span>Find Jobs</span>
        </NavLink>

        <NavLink to="/stud-applications">
          <span className="student-menu-icon">📋</span>
          <span>Applications</span>
        </NavLink>

        <NavLink to="/stud-resumes">
          <span className="student-menu-icon">📄</span>
          <span>My Resumes</span>
        </NavLink>

        <NavLink to="/stud-interviews">
          <span className="student-menu-icon">📅</span>
          <span>Interviews</span>
        </NavLink>

        <NavLink to="/stud-question-bank">
          <span className="student-menu-icon">❓</span>
          <span>Question Bank</span>
        </NavLink>

        <NavLink to="/stud-results">
          <span className="student-menu-icon">📈</span>
          <span>Results & Progress</span>
        </NavLink>

        <NavLink to="/stud-achievements">
          <span className="student-menu-icon">🏆</span>
          <span>Achievements</span>
        </NavLink>

        <NavLink to="/stud-notifications">
          <span className="student-menu-icon">🔔</span>
          <span>Notifications</span>
        </NavLink>

      </nav>


      {/* Bottom Profile */}

      <div className="student-sidebar-bottom">

        <div className="student-profile-mini">

          <div className="student-avatar">
            RS
          </div>

          <div className="student-profile-info">

            <strong>
              Rutuja Shinde
            </strong>

            <small>
              Computer Engineering
            </small>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default SSidebar;