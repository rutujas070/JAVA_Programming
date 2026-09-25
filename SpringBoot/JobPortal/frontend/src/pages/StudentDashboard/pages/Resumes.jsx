import React from "react";

import Header from "../components/Header";

const SResumes = () => {
  return (
    <div className="student-page">

      <Header
        title="My Resumes"
        description="Upload, manage and select your primary resume."
        buttonText="Upload Resume"
      />


      <div className="resume-upload-box">

        <div className="resume-upload-icon">
          📄
        </div>

        <h2>
          Upload Resume
        </h2>

        <p>
          PDF, DOC or DOCX files up to 5MB.
        </p>

        <button className="student-primary-btn">
          Choose File
        </button>

      </div>


      <div className="student-card">

        <div className="student-card-header">

          <h2>
            Resume Versions
          </h2>

          <span className="resume-count">
            3 Resumes
          </span>

        </div>


        <div className="resume-item">

          <div className="resume-icon">
            📄
          </div>

          <div className="resume-info">

            <strong>
              Rutuja_Resume_Java.pdf
            </strong>

            <small>
              Uploaded 20 Aug 2026
            </small>

          </div>

          <span className="primary-badge">
            Primary
          </span>

          <button>
            Download
          </button>

          <button>
            Delete
          </button>

        </div>


        <div className="resume-item">

          <div className="resume-icon">
            📄
          </div>

          <div className="resume-info">

            <strong>
              Rutuja_Resume_Flutter.pdf
            </strong>

            <small>
              Uploaded 15 Aug 2026
            </small>

          </div>

          <button>
            Set Primary
          </button>

        </div>

      </div>

    </div>
  );
};

export default SResumes;