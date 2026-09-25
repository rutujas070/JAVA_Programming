import React from "react";
import { useNavigate } from "react-router-dom";
import DashboardHeader from "../components/DashboardHeader";
import Stats from "../components/Stats";
import RecentJobs from "../components/RecentJobs";
import RecentApplicants from "../components/RecentApplicants";



const RDashboard = ({
  
}) => {
    const navigate = useNavigate();

  // =========================
  // SAMPLE JOB DATA
  // =========================

  const jobs = [
    {
      id: 1,
      title: "Java Spring Boot Developer",
      company: "TechNova Solutions",
      location: "Pune, Maharashtra",
      salary: "₹6 - 10 LPA",
      experience: "1 - 3 Years",
      applicants: 24,
      status: "Active",
      type: "Full Time"
    },

    {
      id: 2,
      title: "React JS Developer",
      company: "WebCraft Technologies",
      location: "Mumbai, Maharashtra",
      salary: "₹5 - 8 LPA",
      experience: "0 - 2 Years",
      applicants: 18,
      status: "Active",
      type: "Full Time"
    },

    {
      id: 3,
      title: "Flutter Developer",
      company: "AppWorks Pvt Ltd",
      location: "Remote",
      salary: "₹4 - 7 LPA",
      experience: "0 - 2 Years",
      applicants: 31,
      status: "Closed",
      type: "Full Time"
    }
  ];


  // =========================
  // SAMPLE APPLICANTS
  // =========================

  const applicants = [
    {
      id: 1,
      name: "Riya Sharma",
      email: "riya.sharma@gmail.com",
      role: "Java Developer",
      experience: "2 Years",
      skills: "Java, Spring Boot, MySQL",
      status: "Pending",
      score: 92
    },

    {
      id: 2,
      name: "Aman Patil",
      email: "aman.patil@gmail.com",
      role: "Backend Developer",
      experience: "1 Year",
      skills: "Java, Spring Boot, PostgreSQL",
      status: "Shortlisted",
      score: 88
    },

    {
      id: 3,
      name: "Sneha Kulkarni",
      email: "sneha.k@gmail.com",
      role: "Full Stack Developer",
      experience: "3 Years",
      skills: "React, Java, Spring Boot",
      status: "Pending",
      score: 85
    },

    {
      id: 4,
      name: "Rahul Joshi",
      email: "rahul.joshi@gmail.com",
      role: "Software Developer",
      experience: "2 Years",
      skills: "Java, React, MySQL",
      status: "Rejected",
      score: 61
    }
  ];


  const totalJobs = jobs.length;

  const activeJobs =
    jobs.filter(
      (job) => job.status === "Active"
    ).length;

  const totalApplicants =
    applicants.length;

  const shortlisted =
    applicants.filter(
      (applicant) =>
        applicant.status === "Shortlisted"
    ).length;


  return (
    <>

      <DashboardHeader
        title="Recruiter Dashboard"
        description="Manage jobs, applicants and interviews from one place."
        buttonText="Post New Job"
        buttonAction={() =>
          navigate("/addjob")
        }
      />


      <Stats
        totalJobs={totalJobs}
        activeJobs={activeJobs}
        totalApplicants={totalApplicants}
        shortlisted={shortlisted}
      />


      <div className="dashboard-content-grid">

        <RecentJobs
          jobs={jobs}
        />

        <RecentApplicants
          applicants={applicants}
        />

      </div>

    </>
  );
};

export default RDashboard;