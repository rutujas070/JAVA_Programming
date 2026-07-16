import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
const [drawerOpen, setDrawerOpen] = useState(false);
return ( 
<div className="min-h-screen bg-[#ecf0f1]">

  {/* Header */}
  {/* Header */}
<header className="bg-[#2c3e50] shadow-md">
  <div className="px-8 py-5 flex justify-between items-center">

    <div className="flex items-center gap-4">

      {/* Drawer Button */}
      <button
        onClick={() => setDrawerOpen(!drawerOpen)}
        className="text-white text-2xl"
      >
        ☰
      </button>

      <div>
        <h1 className="text-white text-3xl font-bold">
          🏢 HostelEase - Rector Panel
        </h1>

        <p className="text-gray-200 text-sm mt-1">
          Smart Dashboard to Manage Leave Requests
        </p>
      </div>

    </div>

  </div>
</header>
{/* Drawer */}
<div
  className={`
    fixed top-0 left-0 h-full w-72
    bg-[#2c3e50]
    shadow-xl
    z-50
    transform
    transition-transform
    duration-300
    ${
      drawerOpen
        ? "translate-x-0"
        : "-translate-x-full"
    }
  `}
>

  <div className="p-6 border-b border-gray-600 flex justify-between items-center">

    <h2 className="text-white text-xl font-bold">
      Menu
    </h2>

    <button
      onClick={() => setDrawerOpen(false)}
      className="text-white text-xl"
    >
      ✖
    </button>

  </div>

  <div className="p-4 flex flex-col gap-3">

    <button
      onClick={() => navigate("/addStudent")}
      className="
        text-left
        text-white
        bg-[#34495e]
        hover:bg-[#3f5873]
        p-3
        rounded-lg
      "
    >
      👤 Add Student
    </button>

    <button
      onClick={() => navigate("/leaveRequest")}
      className="
        text-left
        text-white
        bg-[#34495e]
        hover:bg-[#3f5873]
        p-3
        rounded-lg
      "
    >
      📅 Accept Leave Requests
    </button>

    <button
      onClick={() => navigate("/issue")}
      className="
        text-left
        text-white
        bg-[#34495e]
        hover:bg-[#3f5873]
        p-3
        rounded-lg
      "
    >
      🛠 Manage Issues
    </button>

    <button
      onClick={() => navigate("/rect_notification")}
      className="
        text-left
        text-white
        bg-[#34495e]
        hover:bg-[#3f5873]
        p-3
        rounded-lg
      "
    >
      🔔 Notifications
    </button>

  </div>
</div>

  {/* Main Content */}
  <div className="max-w-7xl mx-auto px-6 py-8">

    {/* Hero Section */}
    <div
      className="
        bg-[#e8f1f8]
        rounded-xl
        shadow-md
        p-8
        mb-8
        flex
        flex-col
        lg:flex-row
        items-center
        gap-8
      "
    >

      <div className="flex-1">

        <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
          Welcome to HostelEase
        </h2>

        <p className="text-gray-700 text-lg">
          Your smart companion for managing hostel leave and
          student information.
        </p>

      </div>

      <div className="flex-1 flex justify-center">

        <img
          src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"
          alt="Hostel"
          className="
            w-full
            max-w-md
            h-64
            object-cover
            rounded-xl
            shadow-md
          "
        />

      </div>

    </div>

    {/* About */}
    <div className="bg-white rounded-xl shadow-md p-8 mb-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">
        📘 About HostelEase
      </h2>

      <div className="text-gray-700 leading-8">
        <p>✔ Built using React and Spring Boot</p>
        <p>✔ Real-time leave tracking and approval system</p>
        <p>✔ Centralized student database</p>
        <p>✔ Fast notifications and communication</p>
        <p>✔ Designed for convenience and reliability</p>
      </div>
    </div>

    {/* Rules */}
    <div className="bg-[#e8f1f8] rounded-xl shadow-md p-8 mb-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">
        📜 Hostel Rules & Regulations
      </h2>

      <div className="text-gray-700 leading-8">
        <p>• Maintain silence after 10 PM</p>
        <p>• No outside guests without permission</p>
        <p>• Clean your room regularly</p>
        <p>• Smoking and alcohol are prohibited</p>
        <p>• Attendance and leave requests must be recorded digitally</p>
      </div>
    </div>

    {/* Facilities */}
    <div className="bg-white rounded-xl shadow-md p-8 mb-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">
        🏢 Hostel Facilities
      </h2>

      <div className="text-gray-700 leading-8">
        <p>✔ 24/7 Security Surveillance</p>
        <p>✔ Wi-Fi & LAN Network</p>
        <p>✔ In-house Cafeteria</p>
        <p>✔ Common Reading Room</p>
        <p>✔ Laundry Services</p>
        <p>✔ Power Backup</p>
      </div>
    </div>

    {/* Admission */}
    <div className="bg-[#e8f1f8] rounded-xl shadow-md p-8 mb-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">
        ✅ Admission Criteria
      </h2>

      <div className="text-gray-700 leading-8">
        <p>• Must be a bonafide student of the college</p>
        <p>• Valid identity and admission proof</p>
        <p>• Fee payment completed before check-in</p>
        <p>• Submission of parental consent form</p>
      </div>
    </div>

    {/* Contact */}
    <div className="bg-white rounded-xl shadow-md p-8">
      <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">
        📞 Contact Information
      </h2>

      <div className="text-gray-700 leading-8">
        <p><strong>Hostel Rector Office</strong></p>
        <p>Email: rectordesk@hostelease.com</p>
        <p>Phone: +91-9876543210</p>

        <br />

        <p><strong>Admin Office</strong></p>
        <p>Phone: +91-8765432109</p>
        <p>Working Hours: Mon-Sat, 9:00 AM to 5:00 PM</p>
      </div>
    </div>

  </div>

</div>

);
}
