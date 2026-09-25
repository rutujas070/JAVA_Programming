import React from "react";

const Stats = ({
  totalJobs,
  activeJobs,
  totalApplicants,
  shortlisted
}) => {

  return (
    <div className="stats-grid">

      {/* Total Jobs */}

      <div className="stat-card">

        <div className="stat-top">

          <div className="stat-icon">
            💼
          </div>

          <span className="stat-change">
            +12%
          </span>

        </div>

        <h3>
          {totalJobs}
        </h3>

        <p>
          Total Jobs
        </p>

      </div>


      {/* Active Jobs */}

      <div className="stat-card">

        <div className="stat-top">

          <div className="stat-icon">
            ✓
          </div>

          <span className="stat-change">
            Active
          </span>

        </div>

        <h3>
          {activeJobs}
        </h3>

        <p>
          Active Jobs
        </p>

      </div>


      {/* Applicants */}

      <div className="stat-card">

        <div className="stat-top">

          <div className="stat-icon">
            👥
          </div>

          <span className="stat-change">
            +24%
          </span>

        </div>

        <h3>
          {totalApplicants}
        </h3>

        <p>
          Total Applicants
        </p>

      </div>


      {/* Shortlisted */}

      <div className="stat-card">

        <div className="stat-top">

          <div className="stat-icon">
            ⭐
          </div>

          <span className="stat-change">
            AI
          </span>

        </div>

        <h3>
          {shortlisted}
        </h3>

        <p>
          Shortlisted Candidates
        </p>

      </div>

    </div>
  );
};

export default Stats;