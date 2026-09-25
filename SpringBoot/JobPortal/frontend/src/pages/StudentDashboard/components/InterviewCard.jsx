import React from "react";

const InterviewCard = ({
  company,
  role,
  date,
  time,
  type,
}) => {
  return (
    <div className="student-interview-card">

      <div className="interview-icon">
        📅
      </div>

      <div className="interview-content">

        <h3>
          {role}
        </h3>

        <p>
          {company}
        </p>

        <div className="interview-info">

          <span>
            📅 {date}
          </span>

          <span>
            ⏰ {time}
          </span>

          <span>
            🎥 {type}
          </span>

        </div>

      </div>

      <button className="student-outline-btn">
        View
      </button>

    </div>
  );
};

export default InterviewCard;