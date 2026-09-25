import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">

      {/* Logo */}
      <div className="admin-logo">

        <div className="admin-logo-box">
          <span>A</span>
        </div>

        <div className="admin-logo-text">
          Admin<span>Hub</span>
        </div>

      </div>


      {/* Section */}
      <div className="admin-section-title">
        ADMIN MENU
      </div>


      {/* Menu */}
      <div className="admin-sidebar-menu">

        <NavLink
          to="/admin-dashboard"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">📊</span>
          <span>Dashboard</span>
        </NavLink>


        <NavLink
          to="/admin-candidates"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">👨‍🎓</span>
          <span>Candidates</span>
        </NavLink>


        <NavLink
          to="/admin-recruiters"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">👔</span>
          <span>Recruiters</span>
        </NavLink>


        <NavLink
          to="/admin-jobs"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">💼</span>
          <span>Job Management</span>
        </NavLink>


        <NavLink
          to="/admin-admins"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">🛡️</span>
          <span>Admin Management</span>
        </NavLink>


        <NavLink
          to="/admin-questions"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">❓</span>
          <span>Questions</span>
        </NavLink>


        <NavLink
          to="/admin-reports"
          className={({ isActive }) =>
            isActive ? "active" : ""
          }
        >
          <span className="admin-menu-icon">📈</span>
          <span>Reports</span>
        </NavLink>

      </div>


      {/* Bottom Profile */}
      <div className="admin-sidebar-bottom">

        <div className="admin-profile-mini">

          <div className="admin-avatar">
            AD
          </div>

          <div className="admin-profile-info">

            <strong>
              Administrator
            </strong>

            <small>
              admin@recruithub.com
            </small>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;