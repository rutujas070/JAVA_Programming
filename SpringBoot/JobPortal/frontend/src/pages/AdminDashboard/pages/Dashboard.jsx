import React from "react";

import Header from "../components/Header";
import StatsCard from "../components/StatsCard";

const Dashboard = () => {

  return (
    <div className="admin-page">

      <Header
        title="Admin Dashboard"
        description="Monitor and manage the recruitment platform."
      />


      {/* Statistics */}

      <div className="admin-stats-grid">

        <StatsCard
          icon="👨‍🎓"
          title="Total Candidates"
          count="2,458"
          description="Registered candidates"
          type="blue"
        />


        <StatsCard
          icon="👔"
          title="Total Recruiters"
          count="186"
          description="Registered recruiters"
          type="purple"
        />


        <StatsCard
          icon="💼"
          title="Total Jobs"
          count="842"
          description="Jobs posted"
          type="green"
        />


        <StatsCard
          icon="📄"
          title="Total Applications"
          count="8,642"
          description="Applications received"
          type="orange"
        />


        <StatsCard
          icon="🤖"
          title="AI Interviews"
          count="1,284"
          description="AI interviews completed"
          type="pink"
        />


        <StatsCard
          icon="📅"
          title="Interviews"
          count="624"
          description="Scheduled interviews"
          type="cyan"
        />


        <StatsCard
          icon="📝"
          title="Tests"
          count="3,421"
          description="Tests completed"
          type="yellow"
        />


        <StatsCard
          icon="🚨"
          title="Reported Jobs"
          count="24"
          description="Need attention"
          type="red"
        />

      </div>


      {/* Platform Overview */}

      <div className="admin-content-grid">

        <div className="admin-card">

          <div className="admin-card-header">

            <div>
              <h2>Platform Overview</h2>

              <p>
                Current recruitment activity
              </p>
            </div>

            <select>
              <option>This Month</option>
              <option>This Week</option>
              <option>This Year</option>
            </select>

          </div>


          <div className="admin-overview-list">

            <div>
              <span>New Candidates</span>
              <strong>+248</strong>
            </div>

            <div>
              <span>New Recruiters</span>
              <strong>+32</strong>
            </div>

            <div>
              <span>New Jobs</span>
              <strong>+126</strong>
            </div>

            <div>
              <span>Applications</span>
              <strong>+1,842</strong>
            </div>

          </div>

        </div>


        {/* Recent Activity */}

        <div className="admin-card">

          <div className="admin-card-header">

            <div>
              <h2>Recent Activity</h2>

              <p>
                Latest platform activities
              </p>
            </div>

          </div>


          <div className="admin-activity-list">

            <div className="admin-activity">

              <span>👨‍🎓</span>

              <div>
                <strong>
                  New candidate registered
                </strong>

                <small>
                  5 minutes ago
                </small>
              </div>

            </div>


            <div className="admin-activity">

              <span>💼</span>

              <div>
                <strong>
                  New job posted
                </strong>

                <small>
                  18 minutes ago
                </small>
              </div>

            </div>


            <div className="admin-activity">

              <span>👔</span>

              <div>
                <strong>
                  Recruiter awaiting approval
                </strong>

                <small>
                  35 minutes ago
                </small>
              </div>

            </div>


            <div className="admin-activity">

              <span>🚨</span>

              <div>
                <strong>
                  Job reported by candidate
                </strong>

                <small>
                  1 hour ago
                </small>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* Pending Actions */}

      <div className="admin-card">

        <div className="admin-card-header">

          <div>
            <h2>Pending Actions</h2>

            <p>
              Items requiring administrator attention
            </p>
          </div>

        </div>


        <div className="admin-pending-grid">

          <div className="admin-pending-item">

            <strong>12</strong>

            <span>
              Recruiters waiting for approval
            </span>

            <button>
              Review
            </button>

          </div>


          <div className="admin-pending-item">

            <strong>18</strong>

            <span>
              Jobs waiting for approval
            </span>

            <button>
              Review
            </button>

          </div>


          <div className="admin-pending-item">

            <strong>24</strong>

            <span>
              Reported jobs
            </span>

            <button>
              Review
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;