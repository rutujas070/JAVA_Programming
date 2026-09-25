import React from "react";

const RecentApplicants = ({
  applicants,
  setActivePage
}) => {

  return (
    <div className="dashboard-card">

      <div className="dashboard-card-header">

        <div>

          <h2>
            Recent Applicants
          </h2>

          <p>
            Latest applications
          </p>

        </div>

        <button
          className="view-all-btn"
          onClick={() =>
            setActivePage("applicants")
          }
        >
          View All
        </button>

      </div>


      <div className="applicant-list">

        {applicants
          .slice(0, 4)
          .map((applicant) => (

            <div
              className="applicant-item"
              key={applicant.id}
            >

              <div className="applicant-avatar">

                {applicant.name
                  .split(" ")
                  .map(
                    (name) =>
                      name[0]
                  )
                  .join("")}

              </div>


              <div className="applicant-info">

                <h3>
                  {applicant.name}
                </h3>

                <p>
                  {applicant.role}
                </p>

              </div>


              <span
                className={
                  applicant.status ===
                  "Shortlisted"
                    ? "status-badge status-shortlisted"
                    : applicant.status ===
                      "Rejected"
                    ? "status-badge status-rejected"
                    : "status-badge status-pending"
                }
              >
                {applicant.status}
              </span>

            </div>

          ))}

      </div>

    </div>
  );
};

export default RecentApplicants;