import React from "react";

import DashboardHeader from "../components/DashboardHeader";


const RApplicants = ({

}) => {

  const applicants = [
    {
      id: 1,
      name: "Riya Sharma",
      email: "riya.sharma@gmail.com",
      role: "Java Developer",
      experience: "2 Years",
      skills: "Java, Spring Boot, MySQL",
      status: "Pending",
      score: 92
    },

    {
      id: 2,
      name: "Aman Patil",
      email: "aman.patil@gmail.com",
      role: "Backend Developer",
      experience: "1 Year",
      skills: "Java, Spring Boot, PostgreSQL",
      status: "Shortlisted",
      score: 88
    },

    {
      id: 3,
      name: "Sneha Kulkarni",
      email: "sneha.k@gmail.com",
      role: "Full Stack Developer",
      experience: "3 Years",
      skills: "React, Java, Spring Boot",
      status: "Pending",
      score: 85
    },

    {
      id: 4,
      name: "Rahul Joshi",
      email: "rahul.joshi@gmail.com",
      role: "Software Developer",
      experience: "2 Years",
      skills: "Java, React, MySQL",
      status: "Rejected",
      score: 61
    }
  ];


  const handleAIShortlist = () => {

    alert(
      "AI analysis started..."
    );

  };


  return (
    <>

      <DashboardHeader
        title="Applicants"
        description="Review candidates who applied for your jobs."
      />


      <div className="dashboard-card">

        <div className="candidate-count">

          <div className="candidate-count-info">

            <span>
              TOTAL APPLICANTS
            </span>

            <strong>
              {applicants.length}
            </strong>

          </div>


          <button
            className="primary-btn"
            onClick={handleAIShortlist}
          >
            ✨ AI Shortlist
          </button>

        </div>


        <div className="applicant-list">

          {applicants.map(
            (applicant) => (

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
                    {" • "}
                    {applicant.experience}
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


                <div className="applicant-actions">

                  <button
                    className="small-btn"
                    onClick={() =>
                      alert(
                        `Viewing ${applicant.name}`
                      )
                    }
                  >
                    Profile
                  </button>


                  <button
                    className="small-btn success"
                    onClick={() =>
                      alert(
                        `${applicant.name} shortlisted`
                      )
                    }
                  >
                    Shortlist
                  </button>


                  <button
                    className="small-btn danger"
                    onClick={() =>
                      alert(
                        `${applicant.name} rejected`
                      )
                    }
                  >
                    Reject
                  </button>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </>
  );
};

export default RApplicants;