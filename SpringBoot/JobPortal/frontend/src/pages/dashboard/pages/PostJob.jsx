import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";


const RPostJob = ({

}) => {

      const navigate = useNavigate();
  const handleCreateJob = (e) => {

    e.preventDefault();

    alert(
      "Job created successfully!"
    );
  };


  return (
    <>

      <DashboardHeader
        title="Post a New Job"
        description="Create a job vacancy and find the right candidate."
      />


      <div className="dashboard-card">

        <div className="dashboard-card-header">

          <div>

            <h2>
              Job Information
            </h2>

            <p>
              Enter complete details about the job
            </p>

          </div>

        </div>


        <form
          className="job-form"
          onSubmit={handleCreateJob}
        >

          <div className="form-grid">


            {/* Job Title */}

            <div className="form-group">

              <label>
                Job Title
              </label>

              <input
                type="text"
                placeholder="e.g. Java Spring Boot Developer"
              />

            </div>


            {/* Company */}

            <div className="form-group">

              <label>
                Company
              </label>

              <input
                type="text"
                placeholder="Company name"
              />

            </div>


            {/* Location */}

            <div className="form-group">

              <label>
                Location
              </label>

              <input
                type="text"
                placeholder="e.g. Pune, Maharashtra"
              />

            </div>


            {/* Salary */}

            <div className="form-group">

              <label>
                Salary
              </label>

              <input
                type="text"
                placeholder="e.g. ₹6 - 10 LPA"
              />

            </div>


            {/* Experience */}

            <div className="form-group">

              <label>
                Experience
              </label>

              <input
                type="text"
                placeholder="e.g. 1 - 3 Years"
              />

            </div>


            {/* Job Type */}

            <div className="form-group">

              <label>
                Job Type
              </label>

              <select>

                <option>
                  Full Time
                </option>

                <option>
                  Part Time
                </option>

                <option>
                  Internship
                </option>

                <option>
                  Contract
                </option>

                <option>
                  Remote
                </option>

              </select>

            </div>


            {/* Skills */}

            <div className="form-group full">

              <label>
                Required Skills
              </label>

              <input
                type="text"
                placeholder="Java, Spring Boot, MySQL, REST API"
              />

            </div>


            {/* Deadline */}

            <div className="form-group">

              <label>
                Application Deadline
              </label>

              <input
                type="date"
              />

            </div>


            {/* Status */}

            <div className="form-group">

              <label>
                Status
              </label>

              <select>

                <option>
                  Active
                </option>

                <option>
                  Draft
                </option>

                <option>
                  Closed
                </option>

              </select>

            </div>


            {/* Description */}

            <div className="form-group full">

              <label>
                Job Description
              </label>

              <textarea
                placeholder="Write complete job description..."
              />

            </div>

          </div>


          <div className="form-footer">

            <button
              type="button"
              className="secondary-btn"
              onClick={() =>
                navigate("/dashboard")
              }
            >
              Cancel
            </button>


            <button
              type="submit"
              className="primary-btn"
            >
              Create Job
            </button>

          </div>

        </form>

      </div>

    </>
  );
};

export default RPostJob;