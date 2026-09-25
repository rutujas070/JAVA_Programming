import React from "react";

const NotificationCard = ({
  icon,
  title,
  description,
  time,
}) => {
  return (
    <div className="student-notification-card">

      <div className="notification-icon">
        {icon}
      </div>

      <div className="notification-content">

        <strong>
          {title}
        </strong>

        <p>
          {description}
        </p>

        <small>
          {time}
        </small>

      </div>

    </div>
  );
};

export default NotificationCard;