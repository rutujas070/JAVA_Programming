import React from "react";

const ApplicationCard = ({
  job,
  company,
  date,
  status,
}) => {
  return (
    <div className="student-application-card">

      <div>

        <h3>
          {job}
        </h3>

        <p>
          {company}
        </p>

        <small>
          Applied on {date}
        </small>

      </div>

      <span className={`application-status ${status?.toLowerCase()}`}>
        {status}
      </span>

    </div>
  );
};

export default ApplicationCard;