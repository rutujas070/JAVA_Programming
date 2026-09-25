import React from "react";

import Header from "../components/Header";

const Candidates = () => {

  const candidates = [
    {
      id: 1,
      name: "Rutuja Shinde",
      email: "rutuja@gmail.com",
      role: "Java Developer",
      status: "Active"
    },
    {
      id: 2,
      name: "Amit Patil",
      email: "amit@gmail.com",
      role: "React Developer",
      status: "Active"
    },
    {
      id: 3,
      name: "Sneha Joshi",
      email: "sneha@gmail.com",
      role: "Data Analyst",
      status: "Inactive"
    },
    {
      id: 4,
      name: "Rahul More",
      email: "rahul@gmail.com",
      role: "Flutter Developer",
      status: "Active"
    }
  ];


  return (
    <div className="admin-page">

      <Header
        title="Candidate Management"
        description="View and manage registered candidates."
      />


      {/* Statistics */}

      <div className="admin-small-stats">

        <div>
          <span>Total Candidates</span>
          <strong>2,458</strong>
        </div>

        <div>
          <span>Active Candidates</span>
          <strong>2,214</strong>
        </div>

        <div>
          <span>Inactive Candidates</span>
          <strong>244</strong>
        </div>

      </div>


      {/* Toolbar */}

      <div className="admin-toolbar">

        <input
          type="text"
          placeholder="Search candidate..."
        />

        <select>
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>

        <button className="admin-primary-btn">
          Export
        </button>

      </div>


      {/* Table */}

      <div className="admin-table-card">

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>

              <tr>
                <th>Candidate</th>
                <th>Email</th>
                <th>Preferred Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>


            <tbody>

              {candidates.map((candidate) => (

                <tr key={candidate.id}>

                  <td>

                    <div className="admin-user-cell">

                      <div className="admin-user-avatar">
                        {candidate.name
                          .substring(0, 2)
                          .toUpperCase()}
                      </div>

                      <strong>
                        {candidate.name}
                      </strong>

                    </div>

                  </td>


                  <td>
                    {candidate.email}
                  </td>


                  <td>
                    {candidate.role}
                  </td>


                  <td>

                    <span
                      className={
                        candidate.status === "Active"
                          ? "admin-status active"
                          : "admin-status inactive"
                      }
                    >
                      {candidate.status}
                    </span>

                  </td>


                  <td>

                    <div className="admin-action-buttons">

                      <button className="view">
                        View
                      </button>

                      <button className="edit">
                        {candidate.status === "Active"
                          ? "Deactivate"
                          : "Activate"}
                      </button>

                      <button className="delete">
                        Delete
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

export default Candidates;