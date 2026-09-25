import React from "react";

import Header from "../components/Header";

const Reports = () => {

  return (
    <div className="admin-page">

      <Header
        title="Reports & Analytics"
        description="View recruitment platform statistics and performance."
      />


      {/* Main Report Statistics */}

      <div className="admin-stats-grid">

        <div className="admin-report-card">
          <span>Total Candidates</span>
          <strong>2,458</strong>
        </div>

        <div className="admin-report-card">
          <span>Hired Candidates</span>
          <strong>486</strong>
        </div>

        <div className="admin-report-card">
          <span>Rejected Candidates</span>
          <strong>1,124</strong>
        </div>

        <div className="admin-report-card">
          <span>Total Recruiters</span>
          <strong>186</strong>
        </div>

        <div className="admin-report-card">
          <span>Total Jobs</span>
          <strong>842</strong>
        </div>

        <div className="admin-report-card">
          <span>Total Applications</span>
          <strong>8,642</strong>
        </div>

        <div className="admin-report-card">
          <span>AI Interviews</span>
          <strong>1,284</strong>
        </div>

        <div className="admin-report-card">
          <span>Interviews</span>
          <strong>624</strong>
        </div>

        <div className="admin-report-card">
          <span>Tests Completed</span>
          <strong>3,421</strong>
        </div>

      </div>


      {/* Candidate Report */}

      <div className="admin-content-grid">

        <div className="admin-card">

          <div className="admin-card-header">

            <div>
              <h2>Candidate Report</h2>

              <p>
                Candidate hiring statistics
              </p>
            </div>

          </div>


          <div className="admin-report-list">

            <div>
              <span>Total Candidates</span>
              <strong>2,458</strong>
            </div>

            <div>
              <span>Hired</span>
              <strong className="success">
                486
              </strong>
            </div>

            <div>
              <span>Rejected</span>
              <strong className="danger">
                1,124
              </strong>
            </div>

            <div>
              <span>Currently Active</span>
              <strong>
                2,214
              </strong>
            </div>

          </div>

        </div>


        {/* Job Report */}

        <div className="admin-card">

          <div className="admin-card-header">

            <div>
              <h2>Job Report</h2>

              <p>
                Job platform statistics
              </p>
            </div>

          </div>


          <div className="admin-report-list">

            <div>
              <span>Total Jobs</span>
              <strong>842</strong>
            </div>

            <div>
              <span>Approved</span>
              <strong className="success">
                764
              </strong>
            </div>

            <div>
              <span>Pending</span>
              <strong className="warning">
                54
              </strong>
            </div>

            <div>
              <span>Reported</span>
              <strong className="danger">
                24
              </strong>
            </div>

          </div>

        </div>

      </div>


      {/* Interview & Test */}

      <div className="admin-card">

        <div className="admin-card-header">

          <div>
            <h2>Interview & Test Analytics</h2>

            <p>
              Performance overview
            </p>
          </div>

        </div>


        <div className="admin-analysis-grid">

          <div className="admin-analysis-item">

            <span>
              AI Interviews
            </span>

            <strong>
              1,284
            </strong>

            <div className="admin-progress">
              <span style={{ width: "78%" }}></span>
            </div>

          </div>


          <div className="admin-analysis-item">

            <span>
              Interviews
            </span>

            <strong>
              624
            </strong>

            <div className="admin-progress">
              <span style={{ width: "56%" }}></span>
            </div>

          </div>


          <div className="admin-analysis-item">

            <span>
              Tests Completed
            </span>

            <strong>
              3,421
            </strong>

            <div className="admin-progress">
              <span style={{ width: "88%" }}></span>
            </div>

          </div>


          <div className="admin-analysis-item">

            <span>
              Applications
            </span>

            <strong>
              8,642
            </strong>

            <div className="admin-progress">
              <span style={{ width: "94%" }}></span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Reports;