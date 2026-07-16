import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

const handleLogin = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const response = await fetch(
      "http://localhost:8080/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
    throw new Error(errorText);
    }

    const data = await response.json();

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("userId", data.id);
    localStorage.setItem(
      "registrationCompleted",
      data.registrationCompleted
    );

   if (data.role === "RECTOR") {
  navigate("/home");
} else if (data.role === "STUDENT") {

  if (data.registrationCompleted === true || data.registrationCompleted === "true") {
    navigate("/student-home");
  } else {
    navigate("/p_info");
  }

}
  } catch (error) {
    console.error(error);
    alert(error.message);
  } finally {
    setLoading(false);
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
      <div className="flex justify-center pt-12 px-4">

        <div className="w-full max-w-md">

          {/* Title */}
          <h2 className="text-center text-3xl font-bold text-[#2c3e50] mb-6">
            🔐 Login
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

            <form
              onSubmit={handleLogin}
              className="space-y-4"
            >

              {/* Email */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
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
                {loading ? "Logging in..." : "Login"}
              </button>

              {/* Register */}
              <div className="text-center pt-2">

                <Link
                  to="/"
                  className="
                    text-[#2c3e50]
                    text-sm
                    hover:underline
                  "
                >
                  New user? Register here
                </Link>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}