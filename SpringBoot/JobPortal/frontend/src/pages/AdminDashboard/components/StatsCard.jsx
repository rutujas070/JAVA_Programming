import React from "react";

const StatsCard = ({
  icon,
  title,
  count,
  description,
  type
}) => {
  return (
    <div className="admin-stat-card">

      <div className={`admin-stat-icon ${type || ""}`}>
        {icon}
      </div>

      <div className="admin-stat-content">

        <span>
          {title}
        </span>

        <strong>
          {count}
        </strong>

        <small>
          {description}
        </small>

      </div>

    </div>
  );
};

export default StatsCard;