import React from "react";

import Header from "../components/Header";

const SProfile = () => {
  return (
    <div className="student-page">

      <Header
        title="My Profile"
        description="Manage your professional profile and career information."
        buttonText="Edit Profile"
      />


      <div className="student-profile-layout">

        {/* Profile Card */}

        <div className="student-card profile-main-card">

          <div className="profile-photo-section">

            <div className="large-profile-avatar">
              RS
            </div>

            <div>

              <h2>
                Rutuja Shinde
              </h2>

              <p>
                Computer Engineering
              </p>

              <button className="student-outline-btn">
                Change Photo
              </button>

            </div>

          </div>


          <div className="profile-details-grid">

            <div>
              <label>Email</label>
              <p>rutuja@example.com</p>
            </div>

            <div>
              <label>Phone</label>
              <p>+91 XXXXX XXXXX</p>
            </div>

            <div>
              <label>Preferred Job Role</label>
              <p>Software Developer</p>
            </div>

            <div>
              <label>Location</label>
              <p>Pune, Maharashtra</p>
            </div>

          </div>

        </div>


        {/* Skills */}

        <div className="student-card">

          <div className="student-card-header">

            <h2>
              Skills
            </h2>

            <button className="student-link-btn">
              Edit
            </button>

          </div>


          <div className="skill-list">

            <span>Java</span>
            <span>Spring Boot</span>
            <span>React</span>
            <span>Flutter</span>
            <span>JavaScript</span>
            <span>SQL</span>
            <span>Git</span>

          </div>

        </div>


        {/* Education */}

        <div className="student-card">

          <div className="student-card-header">

            <h2>
              Education
            </h2>

            <button className="student-link-btn">
              Edit
            </button>

          </div>

          <div className="timeline-item">

            <h3>
              BE Computer Engineering
            </h3>

            <p>
              Zeal College of Engineering and Research
            </p>

            <small>
              2022 - 2026
            </small>

          </div>

        </div>


        {/* Experience */}

        <div className="student-card">

          <div className="student-card-header">

            <h2>
              Experience
            </h2>

            <button className="student-link-btn">
              Add
            </button>

          </div>

          <p className="empty-text">
            Add your work experience to strengthen your profile.
          </p>

        </div>


        {/* Certifications */}

        <div className="student-card">

          <div className="student-card-header">

            <h2>
              Certifications
            </h2>

            <button className="student-link-btn">
              Add
            </button>

          </div>

          <div className="certification-item">

            <strong>
              Java Spring Framework
            </strong>

            <span>
              2026
            </span>

          </div>

        </div>


        {/* Projects */}

        <div className="student-card">

          <div className="student-card-header">

            <h2>
              Projects
            </h2>

            <button className="student-link-btn">
              Add
            </button>

          </div>

          <div className="project-item">

            <h3>
              HostelEase
            </h3>

            <p>
              Smart hostel management system.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SProfile;