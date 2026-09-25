import { useState } from "react";
import "./Login.css";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("CANDIDATE");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      console.log("Login:", {
        email: formData.email,
        password: formData.password,
      });

      // Later:
      // POST /api/auth/login
    } else {
      console.log("Register:", {
        ...formData,
        role,
      });

      // Later:
      // POST /api/auth/register
    }
  };

  return (
    <div className="auth-page">

      {/* Animated background */}
      <div className="background-shape shape-one"></div>
      <div className="background-shape shape-two"></div>
      <div className="background-shape shape-three"></div>

      <div className="auth-container">

        {/* LEFT SIDE */}
        <div className="auth-brand">

          <div className="brand-logo">
            <span>Job Portal</span>
          </div>

          <h1>
            Build your career.
            <br />
            <span>Shape your future.</span>
          </h1>

          <p>
            Find opportunities, prepare for interviews,
            improve your skills and take your career to the
            next level.
          </p>

          <div className="feature-list">
            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Discover better job opportunities</span>
            </div>

            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Practice with mock interviews</span>
            </div>

            <div className="feature">
              <div className="feature-icon">✓</div>
              <span>Track your career progress</span>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="auth-card">

          <div className="auth-header">
            <h2>{isLogin ? "Welcome back" : "Create your account"}</h2>

            <p>
              {isLogin
                ? "Sign in to continue your career journey"
                : "Start your journey toward your dream career"}
            </p>
          </div>

          {/* Toggle */}
          <div className="auth-toggle">

            <button
              className={isLogin ? "active" : ""}
              onClick={() => setIsLogin(true)}
              type="button"
            >
              Sign In
            </button>

            <button
              className={!isLogin ? "active" : ""}
              onClick={() => setIsLogin(false)}
              type="button"
            >
              Sign Up
            </button>

          </div>

          <form onSubmit={handleSubmit}>

            {/* Name - signup only */}
            {!isLogin && (
             <div className="input-group animated-field">
                <label>Full Name</label>

                <div className="input-wrapper">
                    <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    />
                </div>
            </div>
            )}

            {/* Role - signup only */}
            {!isLogin && (
              <div className="input-group animated-field">
                <label>Account Type</label>

                <div className="role-options">

                  <button
                    type="button"
                    className={
                      role === "CANDIDATE"
                        ? "role-btn selected"
                        : "role-btn"
                    }
                    onClick={() => setRole("CANDIDATE")}
                  >
                    <span>👨‍💻</span>
                    <div>
                      <strong>Candidate</strong>
                      <small>Find jobs & practice</small>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={
                      role === "RECRUITER"
                        ? "role-btn selected"
                        : "role-btn"
                    }
                    onClick={() => setRole("RECRUITER")}
                  >
                    <span>🏢</span>
                    <div>
                      <strong>Recruiter</strong>
                      <small>Hire talented people</small>
                    </div>
                  </button>

                </div>
              </div>
            )}

            {/* Email */}
            <div className="input-group">
              <label>Email Address</label>

              <div className="input-wrapper">
                <span className="input-icon">✉</span>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="input-group">
              <div className="label-row">
                <label>Password</label>

                {isLogin && (
                  <button
                    type="button"
                    className="forgot-btn"
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <div className="input-wrapper">
                <span className="input-icon">🔒</span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember */}
            {isLogin && (
              <div className="remember-row">

                <label className="remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

              </div>
            )}

            {/* Submit */}
            <button className="submit-btn" type="submit">
              <span>
                {isLogin ? "Sign In" : "Create Account"}
              </span>

              <span className="arrow">→</span>
            </button>

          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="social-login">

            <button type="button">
              <span>G</span>
              Continue with Google
            </button>

          </div>

          <p className="bottom-text">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
            >
              {isLogin ? " Create account" : " Sign in"}
            </button>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;