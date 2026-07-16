import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function StudRegisterFormPage3({ email, onNext, onBack }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    collegeName: "",
    studentId: "",
    stream: "",
    universityName: "",
    collegeAddress: "",
    yearOfStudy: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.collegeName ||
    !formData.studentId ||
    !formData.stream ||
    !formData.universityName ||
    !formData.collegeAddress ||
    !formData.yearOfStudy
  ) {
    alert("Please fill all fields");
    return;
  }

  try {

    const response = await API.post(
      "/student/education/1",
      {
        collegeName: formData.collegeName,
        studentId: formData.studentId,
        stream: formData.stream,
        universityName: formData.universityName,
        collegeAddress: formData.collegeAddress,
        yearOfStudy: formData.yearOfStudy
      }
    );

    console.log(response.data);

    alert("Educational Information Saved");
    navigate("/parent_info");

    if (onNext) {
      onNext(response.data);
      
    }

  } catch (error) {

    console.error(error);

    alert(
      error.response?.data ||
      "Failed to save educational information"
    );
  }
};

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="bg-slate-800 text-white py-5 px-8 shadow-md">
        <h1 className="text-2xl font-bold">
          HostelEase - Educational Details
        </h1>
      </div>

      <div className="flex justify-center py-10 px-4">
        <div className="w-full max-w-xl">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">
            Educational Details
          </h2>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-lg space-y-5"
          >
            {/* College Name */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                School / College Name
              </label>
              <input
                type="text"
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                placeholder="Enter school or college name"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-500 outline-none"
              />
            </div>

            {/* Student ID */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Student ID
              </label>
              <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                placeholder="Enter student ID"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-500 outline-none"
              />
            </div>

            {/* Stream */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Stream
              </label>
              <input
                type="text"
                name="stream"
                value={formData.stream}
                onChange={handleChange}
                placeholder="Enter stream"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-500 outline-none"
              />
            </div>

            {/* University */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                University Name
              </label>
              <input
                type="text"
                name="universityName"
                value={formData.universityName}
                onChange={handleChange}
                placeholder="Enter university name"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-500 outline-none"
              />
            </div>

            {/* College Address */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                College Address
              </label>
              <textarea
                name="collegeAddress"
                value={formData.collegeAddress}
                onChange={handleChange}
                placeholder="Enter college address"
                rows="3"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-500 outline-none"
              />
            </div>

            {/* Year */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Year of Study
              </label>
              <select
                name="yearOfStudy"
                value={formData.yearOfStudy}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-slate-500 outline-none"
              >
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Post Graduate">Post Graduate</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 pt-5">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg transition"
              >
                Back
              </button>

              <button
                type="submit"
                className="px-6 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded-lg transition"
              >
                Next →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default StudRegisterFormPage3;