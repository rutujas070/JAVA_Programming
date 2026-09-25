import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";


const RShortlisted = ({
}) => {

    const navigate=useNavigate();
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


  const shortlistedCandidates =
    applicants.filter(
      (applicant) =>
        applicant.status ===
        "Shortlisted"
    );


  return (
    <>

      <DashboardHeader
        title="Shortlisted Candidates"
        description="Candidates selected for the next stage."
      />


      <div className="dashboard-card">

        <div className="candidate-count">

          <div className="candidate-count-info">

            <span>
              SHORTLISTED CANDIDATES
            </span>

            <strong>
              {shortlistedCandidates.length}
            </strong>

          </div>

        </div>


        <div className="applicant-list">

          {shortlistedCandidates.length ===
          0 ? (

            <div className="empty-state">

              <div className="empty-state-icon">
                ⭐
              </div>

              <h3>
                No shortlisted candidates
              </h3>

              <p>
                Shortlist candidates from
                the Applicants section.
              </p>

            </div>

          ) : (

            shortlistedCandidates.map(
              (candidate) => (

                <div
                  className="applicant-item"
                  key={candidate.id}
                >

                  <div className="applicant-avatar">

                    {candidate.name
                      .split(" ")
                      .map(
                        (name) =>
                          name[0]
                      )
                      .join("")}

                  </div>


                  <div className="applicant-info">

                    <h3>
                      {candidate.name}
                    </h3>

                    <p>
                      {candidate.role}
                      {" • "}
                      Match Score:{" "}
                      {candidate.score}%
                    </p>

                  </div>


                  <span className="status-badge status-shortlisted">
                    Shortlisted
                  </span>


                  <div className="applicant-actions">

                    <button
                      className="small-btn"
                      onClick={() =>
                        alert(
                          `Viewing resume of ${candidate.name}`
                        )
                      }
                    >
                      Resume
                    </button>


                    <button
                      className="small-btn"
                      onClick={() =>
                        navigate("/interviews")
                      }
                    >
                      Schedule Interview
                    </button>

                  </div>

                </div>

              )
            )

          )}

        </div>

      </div>

    </>
  );
};

export default RShortlisted;