import React from "react";
import { useNavigate } from "react-router-dom";
const RecentJobs = ({
  jobs,
  setActivePage
}) => {
    const navigate=useNavigate();
  return (
    <div className="dashboard-card">

      <div className="dashboard-card-header">

        <div>

          <h2>
            Recent Jobs
          </h2>

          <p>
            Manage your recently posted jobs
          </p>

        </div>

        <button
          className="view-all-btn"
          onClick={() =>
            navigate("/jobs")
          }
        >
          View All
        </button>

      </div>


      <div className="job-list">

        {jobs.map((job) => (

          <div
            className="job-item"
            key={job.id}
          >

            <div className="job-info">

              <div className="job-title-row">

                <h3>
                  {job.title}
                </h3>

                <span
                  className={
                    job.status === "Active"
                      ? "status-badge status-active"
                      : "status-badge status-closed"
                  }
                >
                  {job.status}
                </span>

              </div>


              <div className="job-company">
                {job.company}
              </div>


              <div className="job-meta">

                <span>
                  📍 {job.location}
                </span>

                <span>
                  💰 {job.salary}
                </span>

                <span>
                  👥 {job.applicants} Applicants
                </span>

              </div>

            </div>


            <div className="job-actions">

              <button
                className="icon-btn"
                title="View Job"
                onClick={() =>
                  alert(
                    `Viewing ${job.title}`
                  )
                }
              >
                👁
              </button>


              <button
                className="icon-btn"
                title="Edit Job"
                onClick={() =>
                  navigate("/addjob")
                }
              >
                ✏️
              </button>


              <button
                className="icon-btn delete"
                title="Delete Job"
                onClick={() =>
                  alert(
                    `Delete ${job.title}?`
                  )
                }
              >
                🗑
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default RecentJobs;