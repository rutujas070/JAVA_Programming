import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";


const RJobs = ({
}) => {

      const navigate = useNavigate();
  const jobs = [
    {
      id: 1,
      title: "Java Spring Boot Developer",
      company: "TechNova Solutions",
      location: "Pune, Maharashtra",
      salary: "₹6 - 10 LPA",
      experience: "1 - 3 Years",
      applicants: 24,
      status: "Active",
      type: "Full Time"
    },

    {
      id: 2,
      title: "React JS Developer",
      company: "WebCraft Technologies",
      location: "Mumbai, Maharashtra",
      salary: "₹5 - 8 LPA",
      experience: "0 - 2 Years",
      applicants: 18,
      status: "Active",
      type: "Full Time"
    },

    {
      id: 3,
      title: "Flutter Developer",
      company: "AppWorks Pvt Ltd",
      location: "Remote",
      salary: "₹4 - 7 LPA",
      experience: "0 - 2 Years",
      applicants: 31,
      status: "Closed",
      type: "Full Time"
    }
  ];


  return (
    <>

      <DashboardHeader
        title="My Jobs"
        description="View and manage all your posted jobs."
        buttonText="Post New Job"
        buttonAction={() =>
          navigate("/addjob")
        }
      />


      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              All Jobs
            </h2>

            <p>
              {jobs.length} jobs available
            </p>

          </div>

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
                    💼 {job.type}
                  </span>

                  <span>
                    👥 {job.applicants} Applicants
                  </span>

                </div>

              </div>


              <div className="job-actions">

                <button
                  className="small-btn"
                  onClick={() =>
                    alert(
                      `View ${job.title}`
                    )
                  }
                >
                  View
                </button>


                <button
                  className="small-btn"
                  onClick={() =>
                    navigate("/addjob")
                  }
                >
                  Edit
                </button>


                <button
                  className="small-btn"
                  onClick={() =>
                    navigate("/applicants")
                  }
                >
                  Applicants
                </button>


                <button
                  className="icon-btn delete"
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

    </>
  );
};

export default RJobs;