import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import { getToken, getRole } from "./api";
import RSidebar from "./pages/dashboard/components/Sidebar";
import RDashboard from "./pages/dashboard/pages/Dashboard";
import RPostJob from "./pages/dashboard/pages/PostJob";
import RJobs from "./pages/dashboard/pages/Jobs";
import RApplicants from "./pages/dashboard/pages/Applicants";
import RShortlisted from "./pages/dashboard/pages/Shortlisted";
import RInterviews from "./pages/dashboard/pages/Interviews";
import SSidebar from "./pages/StudentDashboard/components/Sidebar";
import SDashboard from "./pages/StudentDashboard/pages/Dashboard";
import SProfile from "./pages/StudentDashboard/pages/Profile";
import SJobs from "./pages/StudentDashboard/pages/Jobs";
import SApplications from "./pages/StudentDashboard/pages/Applications";
import SResumes from "./pages/StudentDashboard/pages/Resumes";
import SInterviews from "./pages/StudentDashboard/pages/Interviews";
import SQuestionBank from "./pages/StudentDashboard/pages/QuestionBank";
import SResults from "./pages/StudentDashboard/pages/Results";
import SAchievements from "./pages/StudentDashboard/pages/Achievements";
import SNotifications from "./pages/StudentDashboard/pages/Notifications";
import ASidebar from "./pages/AdminDashboard/components/Sidebar";
import ADashboard from "./pages/AdminDashboard/pages/Dashboard";
import ACandidates from "./pages/AdminDashboard/pages/Candidates";
import ARecruiters from "./pages/AdminDashboard/pages/Recruiters";
import AJobs from "./pages/AdminDashboard/pages/Jobs";
import AAdmins from "./pages/AdminDashboard/pages/Admins";
import AQuestions from "./pages/AdminDashboard/pages/Questions";
import AReports from "./pages/AdminDashboard/pages/Reports";
import "./pages/dashboard/RecruiterDashboard.css";
import "./pages/StudentDashboard/StudentDashboard.css";
import "./pages/AdminDashboard/AdminDashboard.css";

function Guard({ role, children }) {
  if (!getToken()) return <Navigate to="/login" replace />;
  if (role && getRole() !== role) return <Navigate to="/" replace />;
  return children;
}
function Recruiter({ children }) { return <Guard role="RECRUITER"><div className="recruiter-dashboard"><RSidebar/><main className="recruiter-main">{children}</main></div></Guard>; }
function Student({ children }) { return <Guard role="CANDIDATE"><div className="student-dashboard"><SSidebar/><main className="student-main">{children}</main></div></Guard>; }
function Admin({ children }) { return <Guard role="ADMIN"><div className="admin-dashboard"><ASidebar/><main className="admin-main">{children}</main></div></Guard>; }

export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<Login/>}/>
    <Route path="/dashboard" element={<Recruiter><RDashboard/></Recruiter>}/>
    <Route path="/addjob" element={<Recruiter><RPostJob/></Recruiter>}/>
    <Route path="/jobs" element={<Recruiter><RJobs/></Recruiter>}/>
    <Route path="/applicants" element={<Recruiter><RApplicants/></Recruiter>}/>
    <Route path="/shortlisted" element={<Recruiter><RShortlisted/></Recruiter>}/>
    <Route path="/interviews" element={<Recruiter><RInterviews/></Recruiter>}/>
    <Route path="/stud-dashboard" element={<Student><SDashboard/></Student>}/>
    <Route path="/stud-profile" element={<Student><SProfile/></Student>}/>
    <Route path="/stud-jobs" element={<Student><SJobs/></Student>}/>
    <Route path="/stud-applications" element={<Student><SApplications/></Student>}/>
    <Route path="/stud-resumes" element={<Student><SResumes/></Student>}/>
    <Route path="/stud-interviews" element={<Student><SInterviews/></Student>}/>
    <Route path="/stud-question-bank" element={<Student><SQuestionBank/></Student>}/>
    <Route path="/stud-results" element={<Student><SResults/></Student>}/>
    <Route path="/stud-achievements" element={<Student><SAchievements/></Student>}/>
    <Route path="/stud-notifications" element={<Student><SNotifications/></Student>}/>
    <Route path="/admin-dashboard" element={<Admin><ADashboard/></Admin>}/>
    <Route path="/admin-candidates" element={<Admin><ACandidates/></Admin>}/>
    <Route path="/admin-recruiters" element={<Admin><ARecruiters/></Admin>}/>
    <Route path="/admin-jobs" element={<Admin><AJobs/></Admin>}/>
    <Route path="/admin-admins" element={<Admin><AAdmins/></Admin>}/>
    <Route path="/admin-questions" element={<Admin><AQuestions/></Admin>}/>
    <Route path="/admin-reports" element={<Admin><AReports/></Admin>}/>
    <Route path="/" element={<Navigate to={getToken() ? (getRole()==="RECRUITER"?"/dashboard":getRole()==="ADMIN"?"/admin-dashboard":"/stud-dashboard") : "/login"} replace/>}/>
    <Route path="/stud-dash" element={<Navigate to="/stud-dashboard" replace/>}/>
    <Route path="/admin" element={<Navigate to="/admin-dashboard" replace/>}/>
    <Route path="*" element={<Navigate to="/login" replace/>}/>
  </Routes></BrowserRouter>;
}
