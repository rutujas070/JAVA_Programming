import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ParentInfo({ prevStep = () => {} }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    parentName: "",
    parentEmail: "",
    phoneNumber: "",
    whatsappNumber: "",
    parentAddress: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.parentName.trim()) {
      newErrors.parentName = "Parent name is required";
    }

    if (!formData.parentEmail.trim()) {
      newErrors.parentEmail = "Parent email is required";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    }

    if (!formData.whatsappNumber.trim()) {
      newErrors.whatsappNumber = "WhatsApp number is required";
    }

    if (!formData.parentAddress.trim()) {
      newErrors.parentAddress = "Parent address is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const response = await API.post("/student/parent/1", {
        parentName: formData.parentName,
        parentEmail: formData.parentEmail,
        parentPhone: formData.phoneNumber,
        whatsappNumber: formData.whatsappNumber,
        parentAddress: formData.parentAddress,
      });

      console.log(response.data);

      alert(
        "Registration Submitted Successfully."
      );

      navigate("/student-home");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data || "Failed to submit registration"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="bg-slate-800 text-white p-5 text-center text-2xl font-bold shadow">
        HostelEase - Parent Information
      </div>

      <div className="max-w-lg mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">
          Parent Information
        </h2>

        <div className="space-y-5">
          <InputField
            label="Parent Name"
            name="parentName"
            value={formData.parentName}
            onChange={handleChange}
            error={errors.parentName}
          />

          <InputField
            label="Parent Email"
            name="parentEmail"
            type="email"
            value={formData.parentEmail}
            onChange={handleChange}
            error={errors.parentEmail}
          />

          <InputField
            label="Phone Number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            error={errors.phoneNumber}
          />

          <InputField
            label="WhatsApp Number"
            name="whatsappNumber"
            value={formData.whatsappNumber}
            onChange={handleChange}
            error={errors.whatsappNumber}
          />

          <InputField
            label="Parent Address"
            name="parentAddress"
            value={formData.parentAddress}
            onChange={handleChange}
            error={errors.parentAddress}
          />
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prevStep}
            className="px-6 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-900"
          >
            Back
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Submit Registration
          </button>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
}) {
  return (
    <div>
      <label className="block mb-1 font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
      />

      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
}

export default ParentInfo;