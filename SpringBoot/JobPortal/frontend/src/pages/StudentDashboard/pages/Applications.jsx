import React from "react";

import Header from "../components/Header";
import ApplicationCard from "../components/ApplicationCard";

const SApplications = () => {
  return (
    <div className="student-page">

      <Header
        title="My Applications"
        description="Track the status and history of your job applications."
      />


      <div className="application-tabs">

        <button className="active">
          All
        </button>

        <button>
          Pending
        </button>

        <button>
          Shortlisted
        </button>

        <button>
          Rejected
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
          job="React Developer"
          company="Digital Labs"
          date="18 Aug 2026"
          status="Pending"
        />

        <ApplicationCard
          job="Software Engineer"
          company="Innovate Labs"
          date="15 Aug 2026"
          status="Rejected"
        />

      </div>


      <div className="student-card">

        <h2>
          Application History
        </h2>

        <p>
          You have submitted 12 applications so far.
        </p>

      </div>

    </div>
  );
};

export default SApplications;