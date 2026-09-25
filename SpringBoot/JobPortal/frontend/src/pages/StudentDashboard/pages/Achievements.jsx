import React from "react";

import Header from "../components/Header";

const SAchievements = () => {
  return (
    <div className="student-page">

      <Header
        title="Achievements"
        description="Your milestones, badges and leaderboard progress."
      />


      <div className="achievement-grid">

        <div className="achievement-card unlocked">

          <div className="achievement-icon">
            🥇
          </div>

          <h3>
            First Mock Test
          </h3>

          <p>
            Completed your first mock test.
          </p>

        </div>


        <div className="achievement-card unlocked">

          <div className="achievement-icon">
            🔟
          </div>

          <h3>
            10 Tests Complete
          </h3>

          <p>
            Completed 10 practice tests.
          </p>

        </div>


        <div className="achievement-card unlocked">

          <div className="achievement-icon">
            💯
          </div>

          <h3>
            90% Score
          </h3>

          <p>
            Scored 90% or higher in a test.
          </p>

        </div>


        <div className="achievement-card">

          <div className="achievement-icon">
            🏆
          </div>

          <h3>
            Top 100
          </h3>

          <p>
            Reach the top 100 leaderboard.
          </p>

        </div>

      </div>


      {/* Points */}

      <div className="student-card">

        <h2>
          Points System
        </h2>


        <div className="points-list">

          <div>
            <span>
              Mock Test
            </span>

            <strong>
              +50
            </strong>
          </div>


          <div>
            <span>
              AI Interview
            </span>

            <strong>
              +100
            </strong>
          </div>


          <div>
            <span>
              Daily Login
            </span>

            <strong>
              +10
            </strong>
          </div>


          <div>
            <span>
              Actual Interview
            </span>

            <strong>
              +150
            </strong>
          </div>

        </div>

      </div>


      {/* Leaderboard */}

      <div className="student-card">

        <div className="student-card-header">

          <h2>
            Leaderboard
          </h2>

          <strong>
            850 Points
          </strong>

        </div>


        <div className="leaderboard-row">

          <span>
            1
          </span>

          <strong>
            Candidate A
          </strong>

          <span>
            1200 pts
          </span>

        </div>


        <div className="leaderboard-row">

          <span>
            2
          </span>

          <strong>
            Candidate B
          </strong>

          <span>
            1100 pts
          </span>

        </div>


        <div className="leaderboard-row current">

          <span>
            15
          </span>

          <strong>
            Rutuja Shinde
          </strong>

          <span>
            850 pts
          </span>

        </div>

      </div>

    </div>
  );
};

export default SAchievements;