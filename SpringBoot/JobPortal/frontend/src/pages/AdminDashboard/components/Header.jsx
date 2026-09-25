import React from "react";

const Header = ({ title, description }) => {
  return (
    <div className="admin-header">

      <div>
        <h1>{title}</h1>

        <p>
          {description}
        </p>
      </div>

      <div className="admin-header-right">

        <button className="admin-notification-btn">
          🔔
          <span>3</span>
        </button>

        <div className="admin-header-profile">
          <div className="admin-header-avatar">
            AD
          </div>

          <div>
            <strong>Administrator</strong>
            <small>Admin</small>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Header;