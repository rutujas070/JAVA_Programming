import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

 function RectorLayout1({ children }) {

  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#f4f7fa]">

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

      <main className="p-8">

        {children}

      </main>

    </div>
  );
}

export default  RectorLayout1;

