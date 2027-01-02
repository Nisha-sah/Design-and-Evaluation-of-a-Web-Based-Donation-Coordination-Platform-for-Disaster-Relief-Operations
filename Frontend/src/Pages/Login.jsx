import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Password visibility state
  const [showPassword, setShowPassword] = useState(false);

  // Loading state
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Login form submit handler
  const formSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Send login details to backend
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      // Check backend response
      if (!response.ok) {
        alert(data.message || "Login failed!");
        return;
      }

      // Store authentication token
      localStorage.setItem("token", data.token);

      // Store logged-in user information
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful!");

      // Navigate to dashboard route
      navigate("/admin");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      {/* Teal outer frame */}
      <div className="w-full max-w-2xl rounded-lg bg-[#288f80] p-14 shadow-lg">
        {/* White login card */}
        <div className="mx-auto max-w-md rounded-md bg-white px-6 py-7 shadow-md">
          <h1 className="mb-5 text-left text-xl font-bold text-gray-900">
            Welcome back
          </h1>

          <form onSubmit={formSubmitHandler} className="flex flex-col gap-3">
            {/* Email field */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">
                Email ID
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
              />
            </div>

            {/* Password field */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  className="w-full rounded border border-gray-400 bg-white px-3 py-2 pr-10 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
                />

                {/* Show / Hide password button */}
                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#288f80]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
              </div>
            </div>

            {/* Remember me and Forgot Password */}
            <div className="flex items-center justify-between text-xs text-gray-600">
              <p>Remember me</p>

              <p className="cursor-pointer text-sky-500 hover:underline">
                Forget Password ?
              </p>
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 cursor-pointer rounded bg-black px-5 py-2 text-xs font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            {/* Register link */}
            <p className="mt-1 text-xs text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-medium text-sky-500 hover:underline"
              >
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
