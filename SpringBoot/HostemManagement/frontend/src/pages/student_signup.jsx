import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    role: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

 const handleSignup = async (e) => {
  e.preventDefault();

  try {

    const payload = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      contactNumber: formData.contact,
      role: formData.role
    };

    const response = await fetch(
      "http://localhost:8080/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      throw new Error("Registration Failed");
    }

    const result = await response.json();

console.log(result);

// Save user data if backend returns it
if (result.id) {
  localStorage.setItem("userId", result.id);
}

alert(result.message || "Registration Successful");

// Navigate based on role
if (formData.role === "RECTOR") {
  navigate("/login");
} else if (formData.role === "STUDENT") {
  navigate("/login");
}
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};

 return (
  <div className="min-h-screen bg-[#ecf0f1]">

    {/* Header */}
    <header className="bg-[#2c3e50] shadow-md">
      <div className="px-8 py-5">
        <h1 className="text-white text-3xl font-bold">
          🏢 HostelEase
        </h1>
      </div>
    </header>

    {/* Main Content */}
    <div className="flex justify-center pt-10 px-4">

      <div className="w-full max-w-md">

        {/* Title */}
        <h2 className="text-center text-3xl font-bold text-[#2c3e50] mb-6">
          👨‍💼 Registration
        </h2>

        {/* Card */}
        <div
          className="
            bg-white
            rounded-xl
            shadow-md
            p-6
            border
            border-gray-100
          "
        >

          {/* Profile Upload */}
          <div className="flex flex-col items-center mb-6">

            <label className="cursor-pointer group">

              <img
                src={preview}
                alt="Profile"
                className="
                  w-24
                  h-24
                  rounded-full
                  object-cover
                  border-2
                  border-gray-300
                  shadow-md
                  transition
                  duration-300
                  group-hover:scale-105
                "
              />

              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>

            <span className="text-xs text-gray-500 mt-2">
              Upload Profile Photo
            </span>

          </div>

          {/* Form */}
          <form
            onSubmit={handleSignup}
            className="space-y-4"
          >

            {/* Full Name */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-lg
                  px-4
                  py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#2c3e50]
                "
              />

            </div>

            {/* Email */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-lg
                  px-4
                  py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#2c3e50]
                "
              />

            </div>

            {/* Password */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-lg
                  px-4
                  py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#2c3e50]
                "
              />

            </div>

            {/* Contact */}
            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Number
              </label>

              <input
                type="text"
                name="contact"
                placeholder="Enter contact number"
                value={formData.contact}
                onChange={handleChange}
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-lg
                  px-4
                  py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#2c3e50]
                "
              />

            </div>
            {/* Role Selection */}
<div>

  <label className="block text-sm font-medium text-gray-700 mb-2">
    Role
  </label>

  <select
    name="role"
    value={formData.role}
    onChange={handleChange}
    className="
      w-full
      border
      border-gray-300
      rounded-lg
      px-4
      py-3
      focus:outline-none
      focus:ring-2
      focus:ring-[#2c3e50]
    "
  >
    <option value="">Select Role</option>
    <option value="STUDENT">Student</option>
    <option value="RECTOR">Rector</option>
  </select>

</div>

            {/* Submit Button */}
            <button
              type="submit"
              className="
                w-full
                bg-[#2c3e50]
                text-white
                font-bold
                py-3
                rounded-lg
                hover:bg-[#34495e]
                transition
              "
            >
              Create Account
            </button>

            {/* Login Link */}
            <div className="text-center pt-2">

              <Link
                to="/login"
                className="
                  text-[#2c3e50]
                  text-sm
                  hover:underline
                "
              >
                Already have an account? Sign In
              </Link>

            </div>

          </form>

        </div>

      </div>

    </div>

  </div>
);
}