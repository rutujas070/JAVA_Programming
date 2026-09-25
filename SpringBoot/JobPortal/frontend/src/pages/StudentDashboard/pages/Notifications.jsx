import React from "react";

import Header from "../components/Header";
import NotificationCard from "../components/NotificationCard";

const SNotifications = () => {
  return (
    <div className="student-page">

      <Header
        title="Notifications"
        description="Stay updated with your applications, interviews and achievements."
      />


      <div className="student-notifications">

        <NotificationCard
          icon="✅"
          title="Application Shortlisted"
          description="Your application for Java Developer has been shortlisted."
          time="2 hours ago"
        />

        <NotificationCard
          icon="📅"
          title="Interview Scheduled"
          description="Your AI interview is scheduled for 25 Aug at 11:00 AM."
          time="5 hours ago"
        />

        <NotificationCard
          icon="⏰"
          title="Interview Reminder"
          description="Your interview starts tomorrow."
          time="Yesterday"
        />

        <NotificationCard
          icon="📊"
          title="Test Result Available"
          description="Your Java mock test result is now available."
          time="2 days ago"
        />

        <NotificationCard
          icon="🏆"
          title="Achievement Unlocked"
          description="Congratulations! You completed 10 mock tests."
          time="3 days ago"
        />

      </div>

    </div>
  );
};

export default SNotifications;