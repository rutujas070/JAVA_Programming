import React from "react";

import Header from "../components/Header";
import InterviewCard from "../components/InterviewCard";

const SInterviews = () => {
  return (
    <div className="student-page">

      <Header
        title="Interviews"
        description="Manage upcoming, previous and AI interviews."
      />


      <div className="interview-tabs">

        <button className="active">
          Upcoming
        </button>

        <button>
          Previous
        </button>

        <button>
          Results
        </button>

        <button>
          Feedback
        </button>

      </div>


      <section className="student-section">

        <h2>
          Upcoming Interviews
        </h2>

        <InterviewCard
          company="Tech Solutions"
          role="Java Developer"
          date="25 Aug 2026"
          time="11:00 AM"
          type="AI Interview"
        />

      </section>


      <section className="student-section">

        <div className="student-card">

          <h2>
            Start AI Interview
          </h2>

          <p>
            Practice with an AI interviewer and improve your interview skills.
          </p>

          <div className="interview-options">

            <select>
              <option>Select Role</option>
              <option>Java Developer</option>
              <option>React Developer</option>
              <option>Flutter Developer</option>
            </select>

            <select>
              <option>Select Level</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <select>
              <option>Select Type</option>
              <option>Technical</option>
              <option>HR</option>
              <option>Mixed</option>
            </select>

          </div>

          <button className="student-primary-btn">
            Start AI Interview
          </button>

        </div>

      </section>

    </div>
  );
};

export default SInterviews;