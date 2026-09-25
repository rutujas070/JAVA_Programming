import React from "react";

import Header from "../components/Header";

const Jobs = () => {

  const jobs = [
    {
      id: 1,
      title: "Java Developer",
      company: "Tech Solutions",
      location: "Pune",
      applicants: 86,
      status: "Approved"
    },
    {
      id: 2,
      title: "React Developer",
      company: "Innovate Systems",
      location: "Mumbai",
      applicants: 52,
      status: "Pending"
    },
    {
      id: 3,
      title: "Flutter Developer",
      company: "Global Technologies",
      location: "Bangalore",
      applicants: 74,
      status: "Approved"
    },
    {
      id: 4,
      title: "Data Analyst",
      company: "Startup Labs",
      location: "Pune",
      applicants: 31,
      status: "Reported"
    }
  ];


  return (
    <div className="admin-page">

      <Header
        title="Job Management"
        description="Approve, reject and manage jobs posted by recruiters."
      />


      <div className="admin-small-stats">

        <div>
          <span>Total Jobs</span>
          <strong>842</strong>
        </div>

        <div>
          <span>Approved Jobs</span>
          <strong>764</strong>
        </div>

        <div>
          <span>Pending Jobs</span>
          <strong>54</strong>
        </div>

        <div>
          <span>Reported Jobs</span>
          <strong>24</strong>
        </div>

      </div>


      <div className="admin-toolbar">

        <input
          type="text"
          placeholder="Search job..."
        />

        <select>
          <option>All Jobs</option>
          <option>Approved</option>
          <option>Pending</option>
          <option>Reported</option>
        </select>

        <select>
          <option>All Locations</option>
          <option>Pune</option>
          <option>Mumbai</option>
          <option>Bangalore</option>
        </select>

      </div>


      <div className="admin-table-card">

        <div className="admin-table-wrapper">

          <table className="admin-table">

            <thead>

              <tr>
                <th>Job</th>
                <th>Company</th>
                <th>Location</th>
                <th>Applicants</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>


            <tbody>

              {jobs.map((job) => (

                <tr key={job.id}>

                  <td>

                    <strong className="admin-job-title">
                      {job.title}
                    </strong>

                  </td>


                  <td>
                    {job.company}
                  </td>


                  <td>
                    {job.location}
                  </td>


                  <td>
                    {job.applicants}
                  </td>


                  <td>

                    <span
                      className={
                        job.status === "Approved"
                          ? "admin-status active"
                          : job.status === "Pending"
                          ? "admin-status pending"
                          : "admin-status reported"
                      }
                    >
                      {job.status}
                    </span>

                  </td>


                  <td>

                    <div className="admin-action-buttons">

                      <button className="view">
                        View
                      </button>

                      {job.status === "Pending" && (
                        <button className="edit">
                          Approve
                        </button>
                      )}

                      {job.status === "Reported" && (
                        <button className="edit">
                          Review
                        </button>
                      )}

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

export default Jobs;