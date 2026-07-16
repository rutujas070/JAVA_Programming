
import { useEffect, useState } from "react";
import API from "../services/api";
import StudentLayout from "../components/StudentLayout";

export default function StudentNotification() {

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {

      const response = await API.get("/notifications");

      const studentNotifications = response.data
        .filter(
          (item) =>
            item.targetRole === "STUDENT" ||
            item.targetRole === "ALL"
        )
        .sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

      setNotifications(studentNotifications);

    } catch (error) {

      console.error(error);

      if (error.response?.status === 403) {
        alert("Session expired. Please login again.");
      } else {
        alert("Failed to load notifications.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <StudentLayout>
      <div className="mx-auto max-w-5xl">

        <div className="rounded-xl bg-white shadow-md p-6">

          <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">
            🔔 Student Notifications
          </h1>

          {loading ? (
            <div className="text-center">
              Loading...
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center text-gray-500">
              No notifications available.
            </div>
          ) : (
            <div className="space-y-5">

              {notifications.map((item) => (

                <div
                  key={item.id}
                  className="border rounded-lg p-4 bg-white shadow-sm"
                >

                  <h3 className="font-bold text-lg text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-gray-600">
                    {item.message}
                  </p>

                  <p className="mt-3 text-sm text-gray-500">
                    {item.createdAt}
                  </p>

                </div>

              ))}

            </div>
          )}

        </div>

      </div>

    </StudentLayout>
  );
}