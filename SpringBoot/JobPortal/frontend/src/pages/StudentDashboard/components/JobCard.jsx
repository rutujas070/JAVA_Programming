import React from "react";
import { useNavigate } from "react-router-dom";

const JobCard = ({
  title,
  company,
  location,
  salary,
  experience,
}) => {

  const navigate = useNavigate();

  return (
    <div className="student-job-card">

      <div className="job-card-top">

        <div className="company-logo">
          {company?.charAt(0)}
        </div>

        <div>

          <h3>
            {title}
          </h3>

          <p>
            {company}
          </p>

        </div>

      </div>


      <div className="job-details">

        <span>
          📍 {location}
        </span>

        <span>
          💰 {salary}
        </span>

        <span>
          🎯 {experience}
        </span>

      </div>


      <div className="job-card-actions">

        <button
          className="student-outline-btn"
          onClick={() => navigate("/jobs")}
        >
          View Job
        </button>

        <button className="student-primary-btn">
          Apply Now
        </button>

      </div>

    </div>
  );
};

export default JobCard;