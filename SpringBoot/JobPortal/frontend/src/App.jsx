// // import { useState } from 'react'
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // // import reactLogo from './assets/react.svg'
// // // import viteLogo from './assets/vite.svg'
// // // import heroImg from './assets/hero.png'
// // // import './App.css'
// // import Login from './pages/auth/Login'
// // import RecruiterDashboard from './pages/dashboard/RecruiterDashboard';

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //    <BrowserRouter>

// //       <Routes>
// //         <Route path="/" element={<RecruiterDashboard />} />
// //         {/* <Route path="/login" element={<Login />} />       */}
  
// //       </Routes>
// //     </BrowserRouter>
// //   )
// // }

// // export default App

// import React from "react";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// import RDashboard from "./pages/dashboard/pages/Dashboard";
// import RPostJob from "./pages/dashboard/pages/PostJob";
// import RJobs from "./pages/dashboard/pages/Jobs";
// import RApplicants from "./pages/dashboard/pages/Applicants";
// import RShortlisted from "./pages/dashboard/pages/Shortlisted";
// import RInterviews from "./pages/dashboard/pages/Interviews";

// import RSidebar from "./pages/dashboard/components/Sidebar";

// import "./pages/dashboard/RecruiterDashboard.css";
// import Sidebar from "./pages/StudentDashboard/components/Sidebar";

// import Dashboard from "./pages/StudentDashboard/pages/Dashboard";
// import Profile from "./pages/StudentDashboard/pages/Profile";
// import Jobs from "./pages/StudentDashboard/pages/Jobs";
// import Applications from "./pages/StudentDashboard/pages/Applications";
// import Resumes from "./pages/StudentDashboard/pages/Resumes";
// import Interviews from "./pages/StudentDashboard/pages/Interviews";
// import QuestionBank from "./pages/StudentDashboard/pages/QuestionBank";
// import Results from "./pages/StudentDashboard/pages/Results";
// import Achievements from "./pages/StudentDashboard/pages/Achievements";
// import Notifications from "./pages/StudentDashboard/pages/Notifications";

// import "./pages/StudentDashboard/StudentDashboard.css";


// const App = () => {

//   return (
//     <BrowserRouter>

//       <div className="recruiter-dashboard">

//         <RSidebar />

//         <main className="recruiter-main">

//           <Routes>

//             {/* Dashboard */}
//             <Route
//               path="/dashboard"
//               element={<RDashboard />}
//             />


//             {/* Add Job */}
//             <Route
//               path="/addjob"
//               element={<RPostJob />}
//             />


//             {/* Jobs */}
//             <Route
//               path="/jobs"
//               element={<RJobs />}
//             />


//             {/* Applicants */}
//             <Route
//               path="/applicants"
//               element={<RApplicants />}
//             />


//             {/* Shortlisted */}
//             <Route
//               path="/shortlisted"
//               element={<RShortlisted />}
//             />


//             {/* Interviews */}
//             <Route
//               path="/interviews"
//               element={<RInterviews />}
//             />


//             {/* Default URL */}
//             <Route
//               path="/"
//               element={
//                 <Navigate
//                   to="/dashboard"
//                   replace
//                 />
//               }
//             />

//             {/* Student dashoard */}

//               <Route
//               path="/stud-dashboard"
//               element={<Dashboard />}
//             />

//             <Route
//               path="/stud-profile"
//               element={<Profile />}
//             />

//             <Route
//               path="/stud-jobs"
//               element={<Jobs />}
//             />

//             <Route
//               path="/stud-applications"
//               element={<Applications />}
//             />

//             <Route
//               path="/stud-resumes"
//               element={<Resumes />}
//             />

//             <Route
//               path="/stud-interviews"
//               element={<Interviews />}
//             />

//             <Route
//               path="/stud-question-bank"
//               element={<QuestionBank />}
//             />

//             <Route
//               path="/stud-results"
//               element={<Results />}
//             />

//             <Route
//               path="/stud-achievements"
//               element={<Achievements />}
//             />

//             <Route
//               path="/stud-notifications"
//               element={<Notifications />}
//             />

//             <Route
//               path="/stud-dash"
//               element={
//                 <Navigate
//                   to="/stud-dashboard"
//                   replace
//                 />
//               }
//             />

//           </Routes>

//         </main>

//       </div>

//     </BrowserRouter>
//   );
// };


// export default App;


import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";


// =====================================================
// RECRUITER
// =====================================================

import RSidebar from "./pages/dashboard/components/Sidebar";

import RDashboard from "./pages/dashboard/pages/Dashboard";
import RPostJob from "./pages/dashboard/pages/PostJob";
import RJobs from "./pages/dashboard/pages/Jobs";
import RApplicants from "./pages/dashboard/pages/Applicants";
import RShortlisted from "./pages/dashboard/pages/Shortlisted";
import RInterviews from "./pages/dashboard/pages/Interviews";

import "./pages/dashboard/RecruiterDashboard.css";


// =====================================================
// STUDENT
// =====================================================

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

import "./pages/StudentDashboard/StudentDashboard.css";


// =====================================================
// ADMIN
// =====================================================

import Sidebar from "./pages/AdminDashboard/components/Sidebar";

import Dashboard from "./pages/AdminDashboard/pages/Dashboard";
import Recruiters from "./pages/AdminDashboard/pages/Recruiters";
import Jobs from "./pages/AdminDashboard/pages/Jobs";
import Admins from "./pages/AdminDashboard/pages/Admins";
import Questions from "./pages/AdminDashboard/pages/Questions";
import Reports from "./pages/AdminDashboard/pages/Reports";

import "./pages/AdminDashboard/AdminDashboard.css";
import Candidates from "./pages/AdminDashboard/pages/Candidates";


// =====================================================
// APP
// =====================================================

const App = () => {

  return (

    <BrowserRouter>

      <Routes>


        {/* =================================================
            RECRUITER DASHBOARD
        ================================================= */}

        <Route
          path="/dashboard"
          element={
            <div className="recruiter-dashboard">

              <RSidebar />

              <main className="recruiter-main">
                <RDashboard />
              </main>

            </div>
          }
        />


        <Route
          path="/addjob"
          element={
            <div className="recruiter-dashboard">

              <RSidebar />

              <main className="recruiter-main">
                <RPostJob />
              </main>

            </div>
          }
        />


        <Route
          path="/jobs"
          element={
            <div className="recruiter-dashboard">

              <RSidebar />

              <main className="recruiter-main">
                <RJobs />
              </main>

            </div>
          }
        />


        <Route
          path="/applicants"
          element={
            <div className="recruiter-dashboard">

              <RSidebar />

              <main className="recruiter-main">
                <RApplicants />
              </main>

            </div>
          }
        />


        <Route
          path="/shortlisted"
          element={
            <div className="recruiter-dashboard">

              <RSidebar />

              <main className="recruiter-main">
                <RShortlisted />
              </main>

            </div>
          }
        />


        <Route
          path="/interviews"
          element={
            <div className="recruiter-dashboard">

              <RSidebar />

              <main className="recruiter-main">
                <RInterviews />
              </main>

            </div>
          }
        />


        {/* =================================================
            STUDENT DASHBOARD
        ================================================= */}

        <Route
          path="/stud-dashboard"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SDashboard />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-profile"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SProfile />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-jobs"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SJobs />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-applications"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SApplications />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-resumes"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SResumes />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-interviews"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SInterviews />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-question-bank"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SQuestionBank />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-results"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SResults />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-achievements"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SAchievements />
              </main>

            </div>
          }
        />


        <Route
          path="/stud-notifications"
          element={
            <div className="student-dashboard">

              <SSidebar />

              <main className="student-main">
                <SNotifications />
              </main>

            </div>
          }
        />


        {/* =================================================
            ADMIN DASHBOARD
        ================================================= */}

        {/* Admin Dashboard */}

        <Route
          path="/admin-dashboard"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Dashboard />
              </main>

            </div>
          }
        />


        {/* User Management */}

        <Route
          path="/admin-candidates"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Candidates />
              </main>

            </div>
          }
        />


        {/* Recruiter Management */}

        <Route
          path="/admin-recruiters"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Recruiters />
              </main>

            </div>
          }
        />


        {/* Job Management */}

        <Route
          path="/admin-jobs"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Jobs />
              </main>

            </div>
          }
        />


        {/* Admin Management */}

        <Route
          path="/admin-management"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Admins />
              </main>

            </div>
          }
        />


        {/* Question Management */}

        <Route
          path="/admin-questions"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Questions />
              </main>

            </div>
          }
        />


        {/* Reports */}

        <Route
          path="/admin-reports"
          element={
            <div className="admin-dashboard">

              <Sidebar />

              <main className="admin-main">
                <Reports />
              </main>

            </div>
          }
        />


        {/* =================================================
            DEFAULT ROUTES
        ================================================= */}

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />


        <Route
          path="/stud-dash"
          element={
            <Navigate
              to="/stud-dashboard"
              replace
            />
          }
        />


        <Route
          path="/admin"
          element={
            <Navigate
              to="/admin-dashboard"
              replace
            />
          }
        />


        {/* =================================================
            PAGE NOT FOUND
        ================================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
};


export default App;