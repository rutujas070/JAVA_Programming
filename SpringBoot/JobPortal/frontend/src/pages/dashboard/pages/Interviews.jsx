import React from "react";

import DashboardHeader from "../components/DashboardHeader";


const RInterviews = () => {

  const interviews = [
    {
      id: 1,
      candidate: "Aman Patil",
      job: "Java Spring Boot Developer",
      date: "22",
      month: "AUG",
      time: "10:30 AM",
      type: "Online"
    },

    {
      id: 2,
      candidate: "Riya Sharma",
      job: "Java Spring Boot Developer",
      date: "24",
      month: "AUG",
      time: "02:00 PM",
      type: "Technical"
    },

    {
      id: 3,
      candidate: "Sneha Kulkarni",
      job: "Full Stack Developer",
      date: "26",
      month: "AUG",
      time: "11:00 AM",
      type: "HR Round"
    }
  ];


  return (
    <>

      <DashboardHeader
        title="Interviews"
        description="Schedule and manage candidate interviews."
        buttonText="Add Interview"
        buttonAction={() =>
          alert(
            "Interview form will open here."
          )
        }
      />


      {/* Upcoming Interviews */}

      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Upcoming Interviews
            </h2>

            <p>
              Scheduled candidate interviews
            </p>

          </div>

          <span className="status-badge status-active">
            {interviews.length} Upcoming
          </span>

        </div>


        <div className="interview-list">

          {interviews.map(
            (interview) => (

              <div
                className="interview-item"
                key={interview.id}
              >

                <div className="interview-date">

                  <strong>
                    {interview.date}
                  </strong>

                  <small>
                    {interview.month}
                  </small>

                </div>


                <div className="interview-info">

                  <h3>
                    {interview.candidate}
                  </h3>

                  <p>
                    {interview.job}
                    {" • "}
                    {interview.time}
                  </p>

                  <span className="interview-type">
                    {interview.type}
                  </span>

                </div>


                <div className="applicant-actions">

                  <button
                    className="small-btn"
                    onClick={() =>
                      alert(
                        "Edit interview"
                      )
                    }
                  >
                    Edit
                  </button>


                  <button
                    className="small-btn"
                    onClick={() =>
                      alert(
                        "Add feedback"
                      )
                    }
                  >
                    Feedback
                  </button>

                </div>

              </div>

            )
          )}

        </div>

      </div>


      {/* Interview Result */}

      <div
        className="dashboard-card"
        style={{
          marginTop: "22px"
        }}
      >

        <div className="dashboard-card-header">

          <div>

            <h2>
              Interview Result
            </h2>

            <p>
              Update candidate result after interview
            </p>

          </div>

        </div>


        <div className="feedback-box">

          <h3>
            Interview Feedback
          </h3>

          <textarea
            placeholder="Write your interview feedback..."
          />


          <div className="result-actions">

            <button
              className="hire-btn"
              onClick={() =>
                alert(
                  "Candidate marked as Hired"
                )
              }
            >
              ✓ Hire Candidate
            </button>


            <button
              className="reject-btn"
              onClick={() =>
                alert(
                  "Candidate rejected"
                )
              }
            >
              ✕ Reject Candidate
            </button>

          </div>

        </div>

      </div>

    </>
  );
};

export default RInterviews;