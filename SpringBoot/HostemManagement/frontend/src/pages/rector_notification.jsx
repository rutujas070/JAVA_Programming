
import { useEffect, useState } from "react";
import API from "../services/api";
import RectorLayout1 from "../components/RectorLayout1";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await API.get("/notifications");

      const rectorNotifications = response.data
  .filter(
    (item) =>
      item.targetRole === "RECTOR" ||
      item.targetRole === "ALL"
  )
  .sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

setNotifications(rectorNotifications);
    } catch (error) {
      console.error(error);

      if (error.response?.status === 403) {
        alert("Access Denied");
      } else {
        alert("Unable to load notifications");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <RectorLayout1>
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-[#2c3e50] mb-8">
          🔔 All Notifications
        </h1>

        {loading ? (
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            Loading...
          </div>
        ) : notifications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            No Notifications Available
          </div>
        ) : (
          <div className="space-y-4">

            {notifications.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-5"
              >
                <h2 className="text-lg font-bold text-[#2c3e50]">
                  {item.title}
                </h2>

                <p className="mt-2 text-gray-700">
                  {item.message}
                </p>

                <div className="flex justify-between mt-3 text-sm">
                  <span className="font-semibold text-blue-600">
                    {item.targetRole}
                  </span>

                  <span className="text-gray-500">
                    {item.createdAt}
                  </span>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </RectorLayout1>
  );
}