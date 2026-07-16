import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function StudRegisterFormPage1({ studentEmail, studentPhoto, onNext }) {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    birthDate: "",
    age: "",
    bloodGroup: "",
    gender: "",
    address: "",
    contactNumber: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.contactNumber) {
    alert("Name and Contact Number are required");
    return;
  }

  try {

    const userId = localStorage.getItem("userId");

    const response = await API.post(
      `/student/personal/${userId}`,
      {
        name: formData.name,
        birthDate: formData.birthDate,
        age: Number(formData.age),
        bloodGroup: formData.bloodGroup,
        gender: formData.gender,
        address: formData.address,
        studentContact: formData.contactNumber
      }
    );

    console.log("Personal Info Saved:", response.data);

    navigate("/m_info");

  } catch (error) {

    console.error(error);

    alert(
      error.response?.data ||
      error.message ||
      "Failed to save personal information"
    );
  }
};

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <div className="bg-slate-800 text-white py-5 px-8 shadow-md">
        <h1 className="text-2xl font-bold">
          HostelEase - Hostel Registration
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center py-10 px-4">
        <h2 className="text-3xl font-bold text-slate-800 mb-8">
          Personal Information
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-xl p-8 rounded-xl shadow-lg space-y-5"
        >
          {/* Name */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* Birth Date */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Birth Date
            </label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Age
            </label>
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Blood Group
            </label>
            <input
              type="text"
              name="bloodGroup"
              placeholder="Enter blood group"
              value={formData.bloodGroup}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          {/* Address */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Address
            </label>
            <textarea
              name="address"
              placeholder="Enter address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* Contact Number */}
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Contact Number
            </label>
            <input
              type="tel"
              name="contactNumber"
              placeholder="Enter contact number"
              value={formData.contactNumber}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
            />
          </div>

          {/* Next Button */}
          <button
            type="submit"
            className="w-full bg-slate-700 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition"
          >
            Next →
          </button>
        </form>
      </div>
    </div>
  );
}

export default StudRegisterFormPage1;