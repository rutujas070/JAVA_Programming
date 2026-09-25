import React from "react";

import { NavLink } from "react-router-dom";


const RSidebar = () => {

  return (
    <aside className="recruiter-sidebar">

      {/* Logo */}

      <div className="recruiter-logo">

        <div className="recruiter-logo-box">
          <span>R</span>
        </div>

        <div className="recruiter-logo-text">
          Recruit<span>Hub</span>
        </div>

      </div>


      {/* Menu Title */}

      <div className="sidebar-section-title">
        MAIN MENU
      </div>


      {/* Menu */}

      <div className="sidebar-menu">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="sidebar-menu-icon">
            📊
          </span>

          <span>
            Dashboard
          </span>
        </NavLink>


        <NavLink
          to="/addjob"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="sidebar-menu-icon">
            ➕
          </span>

          <span>
            Post Job
          </span>
        </NavLink>


        <NavLink
          to="/jobs"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="sidebar-menu-icon">
            💼
          </span>

          <span>
            My Jobs
          </span>
        </NavLink>


        <NavLink
          to="/applicants"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="sidebar-menu-icon">
            👥
          </span>

          <span>
            Applicants
          </span>
        </NavLink>


        <NavLink
          to="/shortlisted"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="sidebar-menu-icon">
            ⭐
          </span>

          <span>
            Shortlisted
          </span>
        </NavLink>


        <NavLink
          to="/interviews"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="sidebar-menu-icon">
            📅
          </span>

          <span>
            Interviews
          </span>
        </NavLink>

      </div>


      {/* Profile */}

      <div className="sidebar-bottom">

        <div className="recruiter-profile-mini">

          <div className="profile-avatar">
            RS
          </div>

          <div className="profile-mini-info">

            <strong>
              Recruiter
            </strong>

            <small>
              recruiter@company.com
            </small>

          </div>

        </div>

      </div>

    </aside>
  );
};


export default RSidebar;