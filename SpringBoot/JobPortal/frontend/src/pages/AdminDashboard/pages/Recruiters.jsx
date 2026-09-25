import React from "react";

import Header from "../components/Header";

const Recruiters = () => {

  const recruiters = [
    {
      id: 1,
      name: "Tech Solutions Pvt Ltd",
      email: "hr@techsolutions.com",
      jobs: 24,
      status: "Approved"
    },
    {
      id: 2,
      name: "Innovate Systems",
      email: "hr@innovate.com",
      jobs: 12,
      status: "Pending"
    },
    {
      id: 3,
      name: "Global Technologies",
      email: "hr@globaltech.com",
      jobs: 18,
      status: "Approved"
    },
    {
      id: 4,
      name: "Startup Labs",
      email: "hr@startuplabs.com",
      jobs: 7,
      status: "Blocked"
    }
  ];


  return (
    <div className="admin-page">

      <Header
        title="Recruiter Management"
        description="Approve, block and manage recruiters."
      />


      <div className="admin-small-stats">

        <div>
          <span>Total Recruiters</span>
          <strong>186</strong>
        </div>

        <div>
          <span>Approved</span>
          <strong>158</strong>
        </div>

        <div>
          <span>Pending Approval</span>
          <strong>12</strong>
        </div>

        <div>
          <span>Blocked</span>
          <strong>16</strong>
        </div>

      </div>


      <div className="admin-toolbar">

        <input
          type="text"
          placeholder="Search recruiter..."
        />

        <select>
          <option>All Recruiters</option>
          <option>Approved</option>
          <option>Pending</option>
          <option>Blocked</option>
        </select>

      </div>


      <div className="admin-table-card">

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>

              <tr>
                <th>Company</th>
                <th>Email</th>
                <th>Total Jobs</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>


            <tbody>

              {recruiters.map((recruiter) => (

                <tr key={recruiter.id}>

                  <td>

                    <div className="admin-user-cell">

                      <div className="admin-company-avatar">
                        {recruiter.name
                          .substring(0, 2)
                          .toUpperCase()}
                      </div>

                      <strong>
                        {recruiter.name}
                      </strong>

                    </div>

                  </td>


                  <td>
                    {recruiter.email}
                  </td>


                  <td>
                    {recruiter.jobs}
                  </td>


                  <td>

                    <span
                      className={
                        recruiter.status === "Approved"
                          ? "admin-status active"
                          : recruiter.status === "Pending"
                          ? "admin-status pending"
                          : "admin-status inactive"
                      }
                    >
                      {recruiter.status}
                    </span>

                  </td>


                  <td>

                    <div className="admin-action-buttons">

                      <button className="view">
                        View
                      </button>

                      <button className="edit">
                        {recruiter.status === "Pending"
                          ? "Approve"
                          : recruiter.status === "Blocked"
                          ? "Unblock"
                          : "Block"}
                      </button>

                      <button className="job">
                        Jobs
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Recruiters;