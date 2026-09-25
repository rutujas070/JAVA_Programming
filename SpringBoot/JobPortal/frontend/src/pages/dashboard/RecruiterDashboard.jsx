// import React, { useState } from "react";
// import "./RecruiterDashboard.css";

// const RecruiterDashboard = () => {
//   const [activePage, setActivePage] = useState("dashboard");

//   // =========================
//   // SAMPLE JOB DATA
//   // =========================

//   const jobs = [
//     {
//       id: 1,
//       title: "Java Spring Boot Developer",
//       company: "TechNova Solutions",
//       location: "Pune, Maharashtra",
//       salary: "₹6 - 10 LPA",
//       experience: "1 - 3 Years",
//       applicants: 24,
//       status: "Active",
//       type: "Full Time",
//     },
//     {
//       id: 2,
//       title: "React JS Developer",
//       company: "WebCraft Technologies",
//       location: "Mumbai, Maharashtra",
//       salary: "₹5 - 8 LPA",
//       experience: "0 - 2 Years",
//       applicants: 18,
//       status: "Active",
//       type: "Full Time",
//     },
//     {
//       id: 3,
//       title: "Flutter Developer",
//       company: "AppWorks Pvt Ltd",
//       location: "Remote",
//       salary: "₹4 - 7 LPA",
//       experience: "0 - 2 Years",
//       applicants: 31,
//       status: "Closed",
//       type: "Full Time",
//     },
//   ];


//   // =========================
//   // SAMPLE APPLICANTS
//   // =========================

//   const applicants = [
//     {
//       id: 1,
//       name: "Riya Sharma",
//       email: "riya.sharma@gmail.com",
//       role: "Java Developer",
//       experience: "2 Years",
//       skills: "Java, Spring Boot, MySQL",
//       status: "Pending",
//       score: 92,
//     },
//     {
//       id: 2,
//       name: "Aman Patil",
//       email: "aman.patil@gmail.com",
//       role: "Backend Developer",
//       experience: "1 Year",
//       skills: "Java, Spring Boot, PostgreSQL",
//       status: "Shortlisted",
//       score: 88,
//     },
//     {
//       id: 3,
//       name: "Sneha Kulkarni",
//       email: "sneha.k@gmail.com",
//       role: "Full Stack Developer",
//       experience: "3 Years",
//       skills: "React, Java, Spring Boot",
//       status: "Pending",
//       score: 85,
//     },
//     {
//       id: 4,
//       name: "Rahul Joshi",
//       email: "rahul.joshi@gmail.com",
//       role: "Software Developer",
//       experience: "2 Years",
//       skills: "Java, React, MySQL",
//       status: "Rejected",
//       score: 61,
//     },
//   ];


//   // =========================
//   // SAMPLE INTERVIEWS
//   // =========================

//   const interviews = [
//     {
//       id: 1,
//       candidate: "Aman Patil",
//       job: "Java Spring Boot Developer",
//       date: "22",
//       month: "AUG",
//       time: "10:30 AM",
//       type: "Online",
//     },
//     {
//       id: 2,
//       candidate: "Riya Sharma",
//       job: "Java Spring Boot Developer",
//       date: "24",
//       month: "AUG",
//       time: "02:00 PM",
//       type: "Technical",
//     },
//     {
//       id: 3,
//       candidate: "Sneha Kulkarni",
//       job: "Full Stack Developer",
//       date: "26",
//       month: "AUG",
//       time: "11:00 AM",
//       type: "HR Round",
//     },
//   ];


//   // =========================
//   // NAVIGATION
//   // =========================

//   const changePage = (page) => {
//     setActivePage(page);
//   };


//   // =========================
//   // SIDEBAR
//   // =========================

//   const renderSidebar = () => {
//     return (
//       <aside className="recruiter-sidebar">

//         {/* Logo */}
//         <div className="recruiter-logo">

//           <div className="recruiter-logo-box">
//             <span>R</span>
//           </div>

//           <div className="recruiter-logo-text">
//             Recruit<span>Hub</span>
//           </div>

//         </div>


//         {/* Menu */}
//         <div className="sidebar-section-title">
//           MAIN MENU
//         </div>


//         <div className="sidebar-menu">

//           <button
//             className={
//               activePage === "dashboard"
//                 ? "active"
//                 : ""
//             }
//             onClick={() => changePage("dashboard")}
//           >
//             <span className="sidebar-menu-icon">
//               📊
//             </span>

//             <span>
//               Dashboard
//             </span>
//           </button>


//           <button
//             className={
//               activePage === "post-job"
//                 ? "active"
//                 : ""
//             }
//             onClick={() => changePage("post-job")}
//           >
//             <span className="sidebar-menu-icon">
//               ➕
//             </span>

//             <span>
//               Post Job
//             </span>
//           </button>


//           <button
//             className={
//               activePage === "jobs"
//                 ? "active"
//                 : ""
//             }
//             onClick={() => changePage("jobs")}
//           >
//             <span className="sidebar-menu-icon">
//               💼
//             </span>

//             <span>
//               My Jobs
//             </span>
//           </button>


//           <button
//             className={
//               activePage === "applicants"
//                 ? "active"
//                 : ""
//             }
//             onClick={() => changePage("applicants")}
//           >
//             <span className="sidebar-menu-icon">
//               👥
//             </span>

//             <span>
//               Applicants
//             </span>
//           </button>


//           <button
//             className={
//               activePage === "shortlisted"
//                 ? "active"
//                 : ""
//             }
//             onClick={() => changePage("shortlisted")}
//           >
//             <span className="sidebar-menu-icon">
//               ⭐
//             </span>

//             <span>
//               Shortlisted
//             </span>
//           </button>


//           <button
//             className={
//               activePage === "interviews"
//                 ? "active"
//                 : ""
//             }
//             onClick={() => changePage("interviews")}
//           >
//             <span className="sidebar-menu-icon">
//               📅
//             </span>

//             <span>
//               Interviews
//             </span>
//           </button>

//         </div>


//         {/* Recruiter Profile */}

//         <div className="sidebar-bottom">

//           <div className="recruiter-profile-mini">

//             <div className="profile-avatar">
//               RS
//             </div>

//             <div className="profile-mini-info">

//               <strong>
//                 Recruiter
//               </strong>

//               <small>
//                 recruiter@company.com
//               </small>

//             </div>

//           </div>

//         </div>

//       </aside>
//     );
//   };


//   // =========================
//   // HEADER
//   // =========================

//   const renderHeader = (
//     title,
//     description,
//     buttonText = null,
//     buttonAction = null
//   ) => {
//     return (
//       <div className="dashboard-header">

//         <div className="dashboard-header-left">

//           <h1>
//             {title}
//           </h1>

//           <p>
//             {description}
//           </p>

//         </div>


//         {buttonText && (
//           <div className="dashboard-header-right">

//             <button
//               className="primary-btn"
//               onClick={buttonAction}
//             >
//               <span className="btn-icon">
//                 +
//               </span>

//               {buttonText}

//             </button>

//           </div>
//         )}

//       </div>
//     );
//   };


//   // =========================
//   // STAT CARDS
//   // =========================

//   const renderStats = () => {

//     const totalJobs = jobs.length;

//     const activeJobs =
//       jobs.filter(
//         (job) => job.status === "Active"
//       ).length;

//     const totalApplicants =
//       applicants.length;

//     const shortlisted =
//       applicants.filter(
//         (applicant) =>
//           applicant.status === "Shortlisted"
//       ).length;


//     return (
//       <div className="stats-grid">

//         {/* Total Jobs */}

//         <div className="stat-card">

//           <div className="stat-top">

//             <div className="stat-icon">
//               💼
//             </div>

//             <span className="stat-change">
//               +12%
//             </span>

//           </div>

//           <h3>
//             {totalJobs}
//           </h3>

//           <p>
//             Total Jobs
//           </p>

//         </div>


//         {/* Active Jobs */}

//         <div className="stat-card">

//           <div className="stat-top">

//             <div className="stat-icon">
//               ✓
//             </div>

//             <span className="stat-change">
//               Active
//             </span>

//           </div>

//           <h3>
//             {activeJobs}
//           </h3>

//           <p>
//             Active Jobs
//           </p>

//         </div>


//         {/* Applicants */}

//         <div className="stat-card">

//           <div className="stat-top">

//             <div className="stat-icon">
//               👥
//             </div>

//             <span className="stat-change">
//               +24%
//             </span>

//           </div>

//           <h3>
//             {totalApplicants}
//           </h3>

//           <p>
//             Total Applicants
//           </p>

//         </div>


//         {/* Shortlisted */}

//         <div className="stat-card">

//           <div className="stat-top">

//             <div className="stat-icon">
//               ⭐
//             </div>

//             <span className="stat-change">
//               AI
//             </span>

//           </div>

//           <h3>
//             {shortlisted}
//           </h3>

//           <p>
//             Shortlisted Candidates
//           </p>

//         </div>

//       </div>
//     );
//   };


//   // =========================
//   // DASHBOARD JOB LIST
//   // =========================

//   const renderRecentJobs = () => {

//     return (
//       <div className="dashboard-card">

//         <div className="dashboard-card-header">

//           <div>

//             <h2>
//               Recent Jobs
//             </h2>

//             <p>
//               Manage your recently posted jobs
//             </p>

//           </div>

//           <button
//             className="view-all-btn"
//             onClick={() => changePage("jobs")}
//           >
//             View All
//           </button>

//         </div>


//         <div className="job-list">

//           {jobs.map((job) => (

//             <div
//               className="job-item"
//               key={job.id}
//             >

//               <div className="job-info">

//                 <div className="job-title-row">

//                   <h3>
//                     {job.title}
//                   </h3>

//                   <span
//                     className={
//                       job.status === "Active"
//                         ? "status-badge status-active"
//                         : "status-badge status-closed"
//                     }
//                   >
//                     {job.status}
//                   </span>

//                 </div>


//                 <div className="job-company">
//                   {job.company}
//                 </div>


//                 <div className="job-meta">

//                   <span>
//                     📍 {job.location}
//                   </span>

//                   <span>
//                     💰 {job.salary}
//                   </span>

//                   <span>
//                     👥 {job.applicants} Applicants
//                   </span>

//                 </div>

//               </div>


//               <div className="job-actions">

//                 <button
//                   className="icon-btn"
//                   title="View Job"
//                   onClick={() =>
//                     alert(`Viewing ${job.title}`)
//                   }
//                 >
//                   👁
//                 </button>


//                 <button
//                   className="icon-btn"
//                   title="Edit Job"
//                   onClick={() =>
//                     changePage("post-job")
//                   }
//                 >
//                   ✏️
//                 </button>


//                 <button
//                   className="icon-btn delete"
//                   title="Delete Job"
//                   onClick={() =>
//                     alert(
//                       `Delete ${job.title}?`
//                     )
//                   }
//                 >
//                   🗑
//                 </button>

//               </div>

//             </div>

//           ))}

//         </div>

//       </div>
//     );
//   };


//   // =========================
//   // RECENT APPLICANTS
//   // =========================

//   const renderRecentApplicants = () => {

//     return (
//       <div className="dashboard-card">

//         <div className="dashboard-card-header">

//           <div>

//             <h2>
//               Recent Applicants
//             </h2>

//             <p>
//               Latest applications
//             </p>

//           </div>

//           <button
//             className="view-all-btn"
//             onClick={() =>
//               changePage("applicants")
//             }
//           >
//             View All
//           </button>

//         </div>


//         <div className="applicant-list">

//           {applicants
//             .slice(0, 4)
//             .map((applicant) => (

//               <div
//                 className="applicant-item"
//                 key={applicant.id}
//               >

//                 <div className="applicant-avatar">
//                   {applicant.name
//                     .split(" ")
//                     .map(
//                       (name) =>
//                         name[0]
//                     )
//                     .join("")}
//                 </div>


//                 <div className="applicant-info">

//                   <h3>
//                     {applicant.name}
//                   </h3>

//                   <p>
//                     {applicant.role}
//                   </p>

//                 </div>


//                 <span
//                   className={
//                     applicant.status ===
//                     "Shortlisted"
//                       ? "status-badge status-shortlisted"
//                       : applicant.status ===
//                         "Rejected"
//                       ? "status-badge status-rejected"
//                       : "status-badge status-pending"
//                   }
//                 >
//                   {applicant.status}
//                 </span>

//               </div>

//             ))}

//         </div>

//       </div>
//     );
//   };


//   // =========================
//   // MAIN DASHBOARD
//   // =========================

//   const renderDashboard = () => {

//     return (
//       <>
//         {renderHeader(
//           "Recruiter Dashboard",
//           "Manage jobs, applicants and interviews from one place.",
//           "Post New Job",
//           () => changePage("post-job")
//         )}

//         {renderStats()}


//         <div className="dashboard-content-grid">

//           {renderRecentJobs()}

//           {renderRecentApplicants()}

//         </div>
//       </>
//     );
//   };


//   // =========================
//   // CREATE JOB FORM
//   // =========================

//   const renderPostJob = () => {

//     return (
//       <>
//         {renderHeader(
//           "Post a New Job",
//           "Create a job vacancy and find the right candidate."
//         )}


//         <div className="dashboard-card">

//           <div className="dashboard-card-header">

//             <div>

//               <h2>
//                 Job Information
//               </h2>

//               <p>
//                 Enter complete details about the job
//               </p>

//             </div>

//           </div>


//           <div className="job-form">

//             <div className="form-grid">


//               {/* Job Title */}

//               <div className="form-group">

//                 <label>
//                   Job Title
//                 </label>

//                 <input
//                   type="text"
//                   placeholder="e.g. Java Spring Boot Developer"
//                 />

//               </div>


//               {/* Company */}

//               <div className="form-group">

//                 <label>
//                   Company
//                 </label>

//                 <input
//                   type="text"
//                   placeholder="Company name"
//                 />

//               </div>


//               {/* Location */}

//               <div className="form-group">

//                 <label>
//                   Location
//                 </label>

//                 <input
//                   type="text"
//                   placeholder="e.g. Pune, Maharashtra"
//                 />

//               </div>


//               {/* Salary */}

//               <div className="form-group">

//                 <label>
//                   Salary
//                 </label>

//                 <input
//                   type="text"
//                   placeholder="e.g. ₹6 - 10 LPA"
//                 />

//               </div>


//               {/* Experience */}

//               <div className="form-group">

//                 <label>
//                   Experience
//                 </label>

//                 <input
//                   type="text"
//                   placeholder="e.g. 1 - 3 Years"
//                 />

//               </div>


//               {/* Job Type */}

//               <div className="form-group">

//                 <label>
//                   Job Type
//                 </label>

//                 <select>

//                   <option>
//                     Full Time
//                   </option>

//                   <option>
//                     Part Time
//                   </option>

//                   <option>
//                     Internship
//                   </option>

//                   <option>
//                     Contract
//                   </option>

//                   <option>
//                     Remote
//                   </option>

//                 </select>

//               </div>


//               {/* Skills */}

//               <div className="form-group full">

//                 <label>
//                   Required Skills
//                 </label>

//                 <input
//                   type="text"
//                   placeholder="Java, Spring Boot, MySQL, REST API"
//                 />

//               </div>


//               {/* Deadline */}

//               <div className="form-group">

//                 <label>
//                   Application Deadline
//                 </label>

//                 <input
//                   type="date"
//                 />

//               </div>


//               {/* Status */}

//               <div className="form-group">

//                 <label>
//                   Status
//                 </label>

//                 <select>

//                   <option>
//                     Active
//                   </option>

//                   <option>
//                     Draft
//                   </option>

//                   <option>
//                     Closed
//                   </option>

//                 </select>

//               </div>


//               {/* Description */}

//               <div className="form-group full">

//                 <label>
//                   Job Description
//                 </label>

//                 <textarea
//                   placeholder="Write complete job description..."
//                 />

//               </div>

//             </div>


//             <div className="form-footer">

//               <button
//                 className="secondary-btn"
//                 onClick={() =>
//                   changePage("dashboard")
//                 }
//               >
//                 Cancel
//               </button>


//               <button
//                 className="primary-btn"
//                 onClick={() =>
//                   alert("Job created successfully!")
//                 }
//               >
//                 Create Job
//               </button>

//             </div>

//           </div>

//         </div>
//       </>
//     );
//   };


//   // =========================
//   // MY JOBS
//   // =========================

//   const renderJobs = () => {

//     return (
//       <>
//         {renderHeader(
//           "My Jobs",
//           "View and manage all your posted jobs.",
//           "Post New Job",
//           () => changePage("post-job")
//         )}


//         <div className="dashboard-card">

//           <div className="dashboard-card-header">

//             <div>

//               <h2>
//                 All Jobs
//               </h2>

//               <p>
//                 {jobs.length} jobs available
//               </p>

//             </div>

//           </div>


//           <div className="job-list">

//             {jobs.map((job) => (

//               <div
//                 className="job-item"
//                 key={job.id}
//               >

//                 <div className="job-info">

//                   <div className="job-title-row">

//                     <h3>
//                       {job.title}
//                     </h3>

//                     <span
//                       className={
//                         job.status === "Active"
//                           ? "status-badge status-active"
//                           : "status-badge status-closed"
//                       }
//                     >
//                       {job.status}
//                     </span>

//                   </div>


//                   <div className="job-company">
//                     {job.company}
//                   </div>


//                   <div className="job-meta">

//                     <span>
//                       📍 {job.location}
//                     </span>

//                     <span>
//                       💰 {job.salary}
//                     </span>

//                     <span>
//                       💼 {job.type}
//                     </span>

//                     <span>
//                       👥 {job.applicants}
//                       Applicants
//                     </span>

//                   </div>

//                 </div>


//                 <div className="job-actions">

//                   <button
//                     className="small-btn"
//                     onClick={() =>
//                       alert(
//                         `View ${job.title}`
//                       )
//                     }
//                   >
//                     View
//                   </button>


//                   <button
//                     className="small-btn"
//                     onClick={() =>
//                       changePage("post-job")
//                     }
//                   >
//                     Edit
//                   </button>


//                   <button
//                     className="small-btn"
//                     onClick={() =>
//                       changePage("applicants")
//                     }
//                   >
//                     Applicants
//                   </button>


//                   <button
//                     className="icon-btn delete"
//                     onClick={() =>
//                       alert(
//                         `Delete ${job.title}?`
//                       )
//                     }
//                   >
//                     🗑
//                   </button>

//                 </div>

//               </div>

//             ))}

//           </div>

//         </div>
//       </>
//     );
//   };


//   // =========================
//   // APPLICANTS
//   // =========================

//   const renderApplicants = () => {

//     return (
//       <>
//         {renderHeader(
//           "Applicants",
//           "Review candidates who applied for your jobs."
//         )}


//         <div className="dashboard-card">

//           <div className="candidate-count">

//             <div className="candidate-count-info">

//               <span>
//                 TOTAL APPLICANTS
//               </span>

//               <strong>
//                 {applicants.length}
//               </strong>

//             </div>


//             <button
//               className="primary-btn"
//               onClick={() =>
//                 alert(
//                   "AI analysis started..."
//                 )
//               }
//             >
//               ✨ AI Shortlist
//             </button>

//           </div>


//           <div className="applicant-list">

//             {applicants.map((applicant) => (

//               <div
//                 className="applicant-item"
//                 key={applicant.id}
//               >

//                 <div className="applicant-avatar">

//                   {applicant.name
//                     .split(" ")
//                     .map(
//                       (name) =>
//                         name[0]
//                     )
//                     .join("")}

//                 </div>


//                 <div className="applicant-info">

//                   <h3>
//                     {applicant.name}
//                   </h3>

//                   <p>
//                     {applicant.role}
//                     {" • "}
//                     {applicant.experience}
//                   </p>

//                 </div>


//                 <span
//                   className={
//                     applicant.status ===
//                     "Shortlisted"
//                       ? "status-badge status-shortlisted"
//                       : applicant.status ===
//                         "Rejected"
//                       ? "status-badge status-rejected"
//                       : "status-badge status-pending"
//                   }
//                 >
//                   {applicant.status}
//                 </span>


//                 <div className="applicant-actions">

//                   <button
//                     className="small-btn"
//                     onClick={() =>
//                       alert(
//                         `Viewing ${applicant.name}`
//                       )
//                     }
//                   >
//                     Profile
//                   </button>


//                   <button
//                     className="small-btn success"
//                     onClick={() =>
//                       alert(
//                         `${applicant.name} shortlisted`
//                       )
//                     }
//                   >
//                     Shortlist
//                   </button>


//                   <button
//                     className="small-btn danger"
//                     onClick={() =>
//                       alert(
//                         `${applicant.name} rejected`
//                       )
//                     }
//                   >
//                     Reject
//                   </button>

//                 </div>

//               </div>

//             ))}

//           </div>

//         </div>
//       </>
//     );
//   };


//   // =========================
//   // SHORTLISTED
//   // =========================

//   const renderShortlisted = () => {

//     const shortlistedCandidates =
//       applicants.filter(
//         (applicant) =>
//           applicant.status ===
//           "Shortlisted"
//       );


//     return (
//       <>
//         {renderHeader(
//           "Shortlisted Candidates",
//           "Candidates selected for the next stage."
//         )}


//         <div className="dashboard-card">

//           <div className="candidate-count">

//             <div className="candidate-count-info">

//               <span>
//                 SHORTLISTED CANDIDATES
//               </span>

//               <strong>
//                 {shortlistedCandidates.length}
//               </strong>

//             </div>

//           </div>


//           <div className="applicant-list">

//             {shortlistedCandidates.length ===
//             0 ? (

//               <div className="empty-state">

//                 <div className="empty-state-icon">
//                   ⭐
//                 </div>

//                 <h3>
//                   No shortlisted candidates
//                 </h3>

//                 <p>
//                   Shortlist candidates from
//                   the Applicants section.
//                 </p>

//               </div>

//             ) : (

//               shortlistedCandidates.map(
//                 (candidate) => (

//                   <div
//                     className="applicant-item"
//                     key={candidate.id}
//                   >

//                     <div className="applicant-avatar">

//                       {candidate.name
//                         .split(" ")
//                         .map(
//                           (name) =>
//                             name[0]
//                         )
//                         .join("")}

//                     </div>


//                     <div className="applicant-info">

//                       <h3>
//                         {candidate.name}
//                       </h3>

//                       <p>
//                         {candidate.role}
//                         {" • "}
//                         Match Score:{" "}
//                         {candidate.score}%
//                       </p>

//                     </div>


//                     <span className="status-badge status-shortlisted">
//                       Shortlisted
//                     </span>


//                     <div className="applicant-actions">

//                       <button
//                         className="small-btn"
//                         onClick={() =>
//                           alert(
//                             `Viewing ${candidate.name}`
//                           )
//                         }
//                       >
//                         Resume
//                       </button>


//                       <button
//                         className="small-btn"
//                         onClick={() =>
//                           changePage(
//                             "interviews"
//                           )
//                         }
//                       >
//                         Schedule Interview
//                       </button>

//                     </div>

//                   </div>

//                 )
//               )

//             )}

//           </div>

//         </div>
//       </>
//     );
//   };


//   // =========================
//   // INTERVIEWS
//   // =========================

//   const renderInterviews = () => {

//     return (
//       <>
//         {renderHeader(
//           "Interviews",
//           "Schedule and manage candidate interviews.",
//           "Add Interview",
//           () =>
//             alert(
//               "Interview form will open here."
//             )
//         )}


//         <div className="dashboard-card">

//           <div className="dashboard-card-header">

//             <div>

//               <h2>
//                 Upcoming Interviews
//               </h2>

//               <p>
//                 Scheduled candidate interviews
//               </p>

//             </div>

//             <span className="status-badge status-active">
//               {interviews.length} Upcoming
//             </span>

//           </div>


//           <div className="interview-list">

//             {interviews.map(
//               (interview) => (

//                 <div
//                   className="interview-item"
//                   key={interview.id}
//                 >

//                   <div className="interview-date">

//                     <strong>
//                       {interview.date}
//                     </strong>

//                     <small>
//                       {interview.month}
//                     </small>

//                   </div>


//                   <div className="interview-info">

//                     <h3>
//                       {interview.candidate}
//                     </h3>

//                     <p>
//                       {interview.job}
//                       {" • "}
//                       {interview.time}
//                     </p>

//                     <span className="interview-type">
//                       {interview.type}
//                     </span>

//                   </div>


//                   <div className="applicant-actions">

//                     <button
//                       className="small-btn"
//                       onClick={() =>
//                         alert(
//                           "Edit interview"
//                         )
//                       }
//                     >
//                       Edit
//                     </button>


//                     <button
//                       className="small-btn"
//                       onClick={() =>
//                         alert(
//                           "Add feedback"
//                         )
//                       }
//                     >
//                       Feedback
//                     </button>

//                   </div>

//                 </div>

//               )
//             )}

//           </div>

//         </div>


//         {/* Feedback */}

//         <div
//           className="dashboard-card"
//           style={{
//             marginTop: "22px",
//           }}
//         >

//           <div className="dashboard-card-header">

//             <div>

//               <h2>
//                 Interview Result
//               </h2>

//               <p>
//                 Update candidate result after interview
//               </p>

//             </div>

//           </div>


//           <div className="feedback-box">

//             <h3>
//               Interview Feedback
//             </h3>

//             <textarea
//               placeholder="Write your interview feedback..."
//             />


//             <div className="result-actions">

//               <button
//                 className="hire-btn"
//                 onClick={() =>
//                   alert(
//                     "Candidate marked as Hired"
//                   )
//                 }
//               >
//                 ✓ Hire Candidate
//               </button>


//               <button
//                 className="reject-btn"
//                 onClick={() =>
//                   alert(
//                     "Candidate rejected"
//                   )
//                 }
//               >
//                 ✕ Reject Candidate
//               </button>

//             </div>

//           </div>

//         </div>

//       </>
//     );
//   };


//   // =========================
//   // PAGE RENDER
//   // =========================

//   const renderPage = () => {

//     switch (activePage) {

//       case "post-job":
//         return renderPostJob();

//       case "jobs":
//         return renderJobs();

//       case "applicants":
//         return renderApplicants();

//       case "shortlisted":
//         return renderShortlisted();

//       case "interviews":
//         return renderInterviews();

//       case "dashboard":
//       default:
//         return renderDashboard();
//     }
//   };


//   // =========================
//   // MAIN JSX
//   // =========================

//   return (
//     <div className="recruiter-dashboard">

//       {/* Background */}

//       <div className="dashboard-shape dashboard-shape-one"></div>

//       <div className="dashboard-shape dashboard-shape-two"></div>


//       {/* Sidebar */}

//       {renderSidebar()}


//       {/* Main Content */}

//       <main className="recruiter-main">

//         {renderPage()}

//       </main>

//     </div>
//   );
// };


// export default RecruiterDashboard;


import React, { useState } from "react";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import PostJob from "./pages/PostJob";
import Jobs from "./pages/Jobs";
import Applicants from "./pages/Applicants";
import Shortlisted from "./pages/Shortlisted";
import Interviews from "./pages/Interviews";

import "./RecruiterDashboard.css";

const RecruiterDashboard = () => {

 

  const renderPage = () => {

    switch (activePage) {

      case "post-job":
        return (
          <PostJob/>
        );

      case "jobs":
        return (
          <Jobs/>
        );

      case "applicants":
        return (
          <Applicants/>
        );

      case "shortlisted":
        return (
          <Shortlisted/>
        );

      case "interviews":
        return (
          <Interviews/>
        );

      default:
        return (
          <Dashboard/>
        );
    }
  };

  return (
    <div className="recruiter-dashboard">

      <div className="dashboard-shape dashboard-shape-one"></div>

      <div className="dashboard-shape dashboard-shape-two"></div>

      <Sidebar
        activePage={activePage}
      />

      <main className="recruiter-main">

        {renderPage()}

      </main>

    </div>
  );
};

export default RecruiterDashboard;