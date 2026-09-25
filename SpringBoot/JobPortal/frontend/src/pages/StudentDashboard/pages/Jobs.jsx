import React from "react";

import Header from "../components/Header";
import JobCard from "../components/JobCard";

const SJobs = () => {
  return (
    <div className="student-page">

      <Header
        title="Find Jobs"
        description="Search and discover jobs matching your skills."
      />


      {/* Search */}

      <div className="job-search-section">

        <input
          type="text"
          placeholder="Search jobs, skills or companies..."
        />

        <select>
          <option>All Locations</option>
          <option>Pune</option>
          <option>Mumbai</option>
          <option>Bangalore</option>
        </select>

        <select>
          <option>All Job Types</option>
          <option>Full Time</option>
          <option>Part Time</option>
          <option>Internship</option>
        </select>

        <button className="student-primary-btn">
          Search
        </button>

      </div>


      {/* Filters */}

      <div className="job-filter-row">

        <button className="filter-btn active">
          All Jobs
        </button>

        <button className="filter-btn">
          Remote
        </button>

        <button className="filter-btn">
          Fresher
        </button>

        <button className="filter-btn">
          Saved
        </button>

      </div>


      {/* Jobs */}

      <div className="student-job-grid">

        <JobCard
          title="Java Developer"
          company="Tech Solutions"
          location="Pune"
          salary="₹5 - 8 LPA"
          experience="0 - 2 Years"
        />

        <JobCard
          title="React Developer"
          company="Digital Labs"
          location="Mumbai"
          salary="₹4 - 7 LPA"
          experience="0 - 1 Years"
        />

        <JobCard
          title="Flutter Developer"
          company="AppWorks"
          location="Remote"
          salary="₹5 - 9 LPA"
          experience="0 - 2 Years"
        />

      </div>

    </div>
  );
};

export default SJobs;