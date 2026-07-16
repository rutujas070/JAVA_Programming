import { useState, useEffect } from "react";
import API from "../services/api";
import StudentLayout from "../components/StudentLayout";

export default function StudentIssueStatus() {
  const [formData, setFormData] = useState({
    name: "",
    room: "",
    floor: "",
    date: new Date().toISOString().split("T")[0],
    issue: "",
  });

  const [issues, setIssues] = useState([]);

useEffect(() => {
  fetchIssues();
}, []);
const fetchIssues = async () => {
  try {

    const response = await API.get("/issues");

    setIssues(response.data);
    
  console.log(JSON.stringify(response.data[0], null, 2));

  } catch (error) {

    console.error("Failed to load issues", error);

  }
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.room ||
    !formData.floor ||
    !formData.issue
  ) {
    alert("Please fill all details");
    return;
  }

  try {

    const userId = localStorage.getItem("userId");

    await API.post("/issues", {
      studentId: userId,
      studentName: formData.name,
      roomNumber: formData.room,
      floorNumber: formData.floor,
      issueDescription: formData.issue,
    });

    alert("Issue Submitted Successfully");

    setFormData({
      name: "",
      room: "",
      floor: "",
      date: new Date().toISOString().split("T")[0],
      issue: "",
    });

    fetchIssues();

  } catch (error) {

    console.error(error);

    alert(
      error.response?.data ||
      "Failed to submit issue"
    );
  }
};

  return (
    <StudentLayout>

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            📢 Report Hostel Issue
          </h1>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 mb-6">

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Room Number
              </label>

              <input
                type="text"
                name="room"
                value={formData.room}
                onChange={handleChange}
                placeholder="Room Number"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Floor Number
              </label>

              <input
                type="text"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
                placeholder="Floor Number"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issue Description
              </label>

              <textarea
                rows="4"
                name="issue"
                value={formData.issue}
                onChange={handleChange}
                placeholder="Describe the issue..."
                className="w-full px-4 py-2 border border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
            </div>

            <button
              type="submit"
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Submit Issue
            </button>
          </form>
        </div>

        {/* Submitted Issues */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-6">

          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Submitted Issues
          </h2>

         {issues.length === 0 ? (
  <div className="text-slate-500">
    No issues submitted yet.
  </div>
) : (
  <div className="space-y-4">
    {issues.map((item) => (
      <div
        key={item.id}
        className="bg-slate-50 border border-slate-200 rounded-xl p-4"
      >
        <h3 className="font-bold text-slate-800 text-base">
          📝 Issue: {item.issueDescription}
        </h3>

        <p className="text-slate-600 mt-2">
          🕒 Days Required:{" "}
          {item.resolutionDays || "Not Provided"}
        </p>

        <p className="text-orange-600 mt-1">
          ⚠️ Delay Reason:{" "}
          {item.delayReason || "Not Provided"}
        </p>

        <p className="text-green-600 mt-1">
          Status: {item.status}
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