import React from "react";
import { useNavigate } from "react-router-dom";

import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import JobCard from "../components/JobCard";
import ApplicationCard from "../components/ApplicationCard";
import InterviewCard from "../components/InterviewCard";

const SDashboard = () => {

  const navigate = useNavigate();

  return (
    <div className="student-page">

      <Header
        title="Welcome back, Rutuja 👋"
        description="Track your career progress, applications and interviews."
        buttonText="Find Jobs"
        buttonAction={() => navigate("/jobs")}
      />


      {/* Statistics */}

      <div className="student-stats-grid">

        <StatsCard
          icon="💼"
          title="Applied Jobs"
          value="12"
          description="Total applications"
        />

        <StatsCard
          icon="📅"
          title="Interviews"
          value="4"
          description="Total AI interviews"
        />

        <StatsCard
          icon="📝"
          title="Tests Completed"
          value="18"
          description="Mock tests"
        />

        <StatsCard
          icon="🏆"
          title="Achievements"
          value="6"
          description="Badges unlocked"
        />

      </div>


      {/* Recommended Jobs */}

      <section className="student-section">

        <div className="student-section-header">

          <div>

            <h2>
              Recommended Jobs
            </h2>

            <p>
              Jobs matching your profile and skills.
            </p>

          </div>

          <button
            className="student-link-btn"
            onClick={() => navigate("/jobs")}
          >
            View All
          </button>

        </div>


        <div className="student-job-grid">

          <JobCard
            title="Java Developer"
            company="Tech Solutions"
            location="Pune"
            salary="₹5 - 8 LPA"
            experience="0 - 2 Years"
          />

          <JobCard
            title="Flutter Developer"
            company="AppWorks"
            location="Mumbai"
            salary="₹4 - 7 LPA"
            experience="0 - 1 Years"
          />

        </div>

      </section>


      {/* Applications */}

      <section className="student-section">

        <div className="student-section-header">

          <div>

            <h2>
              Recent Applications
            </h2>

            <p>
              Track your latest job applications.
            </p>

          </div>

          <button
            className="student-link-btn"
            onClick={() => navigate("/applications")}
          >
            View All
          </button>

        </div>


        <div className="student-list">

          <ApplicationCard
            job="Java Developer"
            company="Tech Solutions"
            date="20 Aug 2026"
            status="Shortlisted"
          />

          <ApplicationCard
            job="Software Engineer"
            company="Innovate Labs"
            date="18 Aug 2026"
            status="Pending"
          />

        </div>

      </section>


      {/* Upcoming Interview */}

      <section className="student-section">

        <div className="student-section-header">

          <div>

            <h2>
              Upcoming Interview
            </h2>

            <p>
              Your next scheduled interview.
            </p>

          </div>

          <button
            className="student-link-btn"
            onClick={() => navigate("/interviews")}
          >
            View All
          </button>

        </div>


        <InterviewCard
          company="Tech Solutions"
          role="Java Developer Interview"
          date="25 Aug 2026"
          time="11:00 AM"
          type="AI Interview"
        />

      </section>

    </div>
  );
};

export default SDashboard;