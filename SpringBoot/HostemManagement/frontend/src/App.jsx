import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./pages/student_signup";
import Login from "./pages/student_login";
import Home from "./pages/home";
import AddStudent from "./pages/add_student";
import LeaveRequests from "./pages/leave_request";
import RectorIssueInbox from "./pages/issue_dashboard";
import Notifications from "./pages/rector_notification";
import StudentIssueStatus from "./student/post_issue";
import ApplyLeave from "./student/apply_leave";
import StudentNotification from "./student/notification";
import StudRegisterFormPage1 from "./student/personla_info";
import StudRegisterFormPage2 from "./student/medical_info";
import StudRegisterFormPage3 from "./student/education_info";
import ParentInfo from "./student/parent_info";
import StudentHome from "./student/student_home";
import Test from "./student/text";


function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />      
        <Route path="/home" element={<Home />} />
        <Route path="/addStudent" element={<AddStudent/>}/>
        <Route path="/leaveRequest" element={<LeaveRequests/>}/>
        <Route path="/issue" element={<RectorIssueInbox/>}/>
        <Route path="/rect_notification" element={<Notifications/>}/>
        <Route path="/post_issue" element={<StudentIssueStatus/>}/>
        <Route path="/leave" element={<ApplyLeave/>}/>
        <Route path="/notify" element={<StudentNotification/>}/>
        <Route path="/p_info" element={<StudRegisterFormPage1/>}/>
        <Route path="/m_info" element={<StudRegisterFormPage2/>}/>
        <Route path="/e_info" element={<StudRegisterFormPage3/>}/>
        <Route path="/parent_info" element={<ParentInfo/>}/>
        <Route path="/student-home" element={<StudentHome/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;