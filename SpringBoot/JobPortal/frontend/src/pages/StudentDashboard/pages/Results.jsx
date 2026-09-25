import React from "react";

import Header from "../components/Header";
import StatsCard from "../components/StatsCard";

const SResults = () => {
  return (
    <div className="student-page">

      <Header
        title="Results & Progress"
        description="Track your learning and interview performance."
      />


      <div className="student-stats-grid">

        <StatsCard
          icon="📝"
          title="Total Tests"
          value="18"
          description="Mock tests completed"
        />

        <StatsCard
          icon="🤖"
          title="AI Interviews"
          value="6"
          description="Interviews completed"
        />

        <StatsCard
          icon="💼"
          title="Actual Interviews"
          value="4"
          description="Company interviews"
        />

        <StatsCard
          icon="🎯"
          title="Average Score"
          value="82%"
          description="Overall performance"
        />

      </div>


      <div className="student-progress-grid">

        <div className="student-card">

          <h2>
            Strong Topics
          </h2>

          <div className="progress-item">

            <div>
              <span>
                Java
              </span>

              <strong>
                90%
              </strong>
            </div>

            <div className="progress-bar">
              <span style={{ width: "90%" }}></span>
            </div>

          </div>


          <div className="progress-item">

            <div>
              <span>
                SQL
              </span>

              <strong>
                85%
              </strong>
            </div>

            <div className="progress-bar">
              <span style={{ width: "85%" }}></span>
            </div>

          </div>

        </div>


        <div className="student-card">

          <h2>
            Areas to Improve
          </h2>

          <div className="improvement-item">
            <span>
              React
            </span>

            <strong>
              62%
            </strong>
          </div>

          <div className="improvement-item">
            <span>
              System Design
            </span>

            <strong>
              58%
            </strong>
          </div>

          <div className="improvement-item">
            <span>
              DSA
            </span>

            <strong>
              65%
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
};

export default SResults;