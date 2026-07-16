
import { useEffect, useState } from "react";
import RectorLayout1 from "../components/RectorLayout1";

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/api/issues", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to load issues");
      }

      const data = await response.json();
      console.log(JSON.stringify(data, null, 2));

      setIssues(data);
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // SEND RESPONSE (IN_PROGRESS)
  const sendResponse = async (issue) => {
    const days = issue.responseDays || "";
    const reason = issue.delayReason || "";

    if (!days || Number(days) <= 0) {
      alert("Please enter valid resolution days");
      return;
    }

    if (Number(days) > 8 && !reason.trim()) {
      alert("Please provide delay reason");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8080/api/issues/${issue.id}?days=${days}&reason=${encodeURIComponent(
          reason
        )}&status=IN_PROGRESS`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send response");
      }

      setIssues((prev) =>
        prev.map((item) =>
          item.id === issue.id
            ? {
                ...item,
                status: "IN_PROGRESS",
                responseDays: days,
                delayReason: reason,
              }
            : item
        )
      );

      alert("Response Sent Successfully");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // MARK RESOLVED (SOLVED)
  const markResolved = async (issue) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8080/api/issues/${issue.id}?days=${issue.responseDays || ""}&reason=${encodeURIComponent(
          issue.delayReason || ""
        )}&status=SOLVED`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to mark issue resolved");
      }

      setIssues((prev) =>
        prev.map((item) =>
          item.id === issue.id
            ? { ...item, status: "SOLVED" }
            : item
        )
      );

      alert("Issue marked as resolved");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <RectorLayout1>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#2c3e50] mb-8">
          🛠 Student Issues
        </h1>

        {loading ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            Loading Issues...
          </div>
        ) : issues.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            No Issues Found
          </div>
        ) : (
          <div className="space-y-6">
            {issues.map((issue) => (
              <div
                key={issue.id}
                className="bg-white rounded-xl shadow-md border border-gray-200 p-6"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-[#2c3e50]">
                      {issue.title}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      {issue.studentName}
                    </p>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      issue.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-700"
                        : issue.status === "IN_PROGRESS"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {issue.status}
                  </span>
                </div>

                <hr className="my-5" />

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="mb-2">
                      <strong>Room :</strong> {issue.roomNumber}
                    </p>

                    <p className="mb-2">
                      <strong>Floor :</strong> {issue.floorNumber}
                    </p>

                    <p className="mb-2">
                      <strong>Date :</strong> {issue.createdAt}
                    </p>
                  </div>

                  <div>
                    <label className="font-semibold">Description</label>
                    <div className="bg-gray-100 rounded-lg p-3 mt-2">
                      {issue.issueDescription}
                    </div>
                  </div>
                </div>

                {/* RESOLUTION DAYS */}
                <div className="mt-5">
                  <label className="block font-semibold mb-2">
                    Resolution Days
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={issue.responseDays || ""}
                    onChange={(e) =>
                      setIssues((prev) =>
                        prev.map((item) =>
                          item.id === issue.id
                            ? {
                                ...item,
                                responseDays: e.target.value,
                              }
                            : item
                        )
                      )
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    placeholder="Enter number of days"
                  />
                </div>

                {/* DELAY REASON */}
                <div className="mt-4">
                  <label className="block font-semibold mb-2">
                    Delay Reason (Only if more than 8 days)
                  </label>

                  <textarea
                    rows={3}
                    value={issue.delayReason || ""}
                    onChange={(e) =>
                      setIssues((prev) =>
                        prev.map((item) =>
                          item.id === issue.id
                            ? {
                                ...item,
                                delayReason: e.target.value,
                              }
                            : item
                        )
                      )
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                    placeholder="Enter delay reason..."
                  />
                </div>

                {/* BUTTONS */}
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => sendResponse(issue)}
                    className="bg-[#2c3e50] hover:bg-[#34495e] text-white px-6 py-2 rounded-lg transition"
                  >
                    Send Response
                  </button>

                  <button
                    onClick={() => markResolved(issue)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
                  >
                    Mark Resolved
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </RectorLayout1>
  );
}