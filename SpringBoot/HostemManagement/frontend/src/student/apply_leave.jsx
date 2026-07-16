import { useState } from "react";
import API from "../services/api";
import StudentLayout from "../components/StudentLayout";

function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-medium">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-700"
      />
    </div>
  );
}

export default function ApplyLeave() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    room: "",
    floor: "",
    leaveDate: "",
    returnDate: "",
    reason: "",
    address: "",
    relative: "",
    parentName: "",
    parentPhone: "",
    parentEmail: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/leave/apply", {
        studentName: formData.name,
        email: formData.email,
        roomNumber: formData.room,
        floorNumber: formData.floor,
        leaveDate: formData.leaveDate,
        returnDate: formData.returnDate,
        reason: formData.reason,
        address: formData.address,
        relativeName: formData.relative,
        parentName: formData.parentName,
        parentContact: formData.parentPhone,
        parentEmail: formData.parentEmail,
      });

      console.log(response.data);

      alert("Leave Application Submitted Successfully!");

      setFormData({
        name: "",
        email: "",
        room: "",
        floor: "",
        leaveDate: "",
        returnDate: "",
        reason: "",
        address: "",
        relative: "",
        parentName: "",
        parentPhone: "",
        parentEmail: "",
      });
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Failed to submit application");
    }
  };

  return (
    <StudentLayout>
      <div className="mx-auto max-w-4xl bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Leave Application Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          <InputField
            label="Student Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <InputField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />

          <div className="grid grid-cols-2 gap-6">

            <InputField
              label="Room Number"
              name="room"
              value={formData.room}
              onChange={handleChange}
            />

            <InputField
              label="Floor Number"
              name="floor"
              value={formData.floor}
              onChange={handleChange}
            />

          </div>

          <div className="grid grid-cols-2 gap-6">

            <InputField
              label="Leave Date"
              name="leaveDate"
              type="date"
              value={formData.leaveDate}
              onChange={handleChange}
            />

            <InputField
              label="Return Date"
              name="returnDate"
              type="date"
              value={formData.returnDate}
              onChange={handleChange}
            />

          </div>

          <div className="flex flex-col gap-2">
            <label className="font-medium">
              Reason
            </label>

            <textarea
              name="reason"
              rows="4"
              value={formData.reason}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-slate-700"
            />
          </div>

          <InputField
            label="Address During Leave"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />

          <InputField
            label="Relative Name"
            name="relative"
            value={formData.relative}
            onChange={handleChange}
          />

          <hr />

          <h2 className="text-xl font-bold">
            Parent Information
          </h2>

          <InputField
            label="Parent Name"
            name="parentName"
            value={formData.parentName}
            onChange={handleChange}
          />

          <InputField
            label="Parent Phone"
            name="parentPhone"
            value={formData.parentPhone}
            onChange={handleChange}
          />

          <InputField
            label="Parent Email"
            name="parentEmail"
            type="email"
            value={formData.parentEmail}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-900"
          >
            Submit Leave Application
          </button>

        </form>

      </div>
    </StudentLayout>
  );
}