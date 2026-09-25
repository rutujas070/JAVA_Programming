import React from "react";

const StatsCard = ({
  icon,
  title,
  value,
  description,
}) => {
  return (
    <div className="student-stat-card">

      <div className="student-stat-icon">
        {icon}
      </div>

      <div className="student-stat-content">

        <span>
          {title}
        </span>

        <strong>
          {value}
        </strong>

        <small>
          {description}
        </small>

      </div>

    </div>
  );
};

export default StatsCard;