import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");

  // Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form submission handler
  const formSubmitHandler = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long!");
      return;
    }

    // Password validation using Regex
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordRegex.test(password)) {
      alert(
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character!",
      );
      return;
    }
    //For backend implementation

    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert(data.message || "Registered successfully!");
      navigate("/login");
    } catch (error) {
      alert("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      {/* Teal outer frame */}
      <div className="w-full max-w-2xl rounded-lg bg-[#288f80] p-14 shadow-lg">
        {/* White registration card */}
        <div className="mx-auto max-w-md rounded-md bg-white px-6 py-7 shadow-md">
          <h1 className="mb-5 text-left text-xl font-bold text-gray-900">
            Create your Account
          </h1>

          <p className="mb-5 text-xs text-gray-500">
            Register to support disaster relief operations
          </p>

          <form onSubmit={formSubmitHandler} className="flex flex-col gap-3">
            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded border border-gray-400 bg-white px-3 py-2 pr-10 text-xs text-gray-800 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
                />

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

            {/* Confirm Password */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full rounded border border-gray-400 bg-white px-3 py-2 pr-10 text-xs text-gray-800 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#288f80]"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <Eye size={18} />
                  ) : (
                    <EyeOff size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* User Role */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">
                User Role
              </label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-xs text-gray-800 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
              >
                <option value="">Select Your Role</option>
                <option value="admin">Admin</option>
                <option value="donor">Donor</option>
                <option value="relief-organization">Relief Organization</option>
                <option value="affected-person">Affected Person</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="mt-2 flex items-center gap-2">
              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer rounded bg-black px-5 py-2 text-xs font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Registering..." : "Register"}
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="cursor-pointer rounded border border-gray-400 bg-white px-5 py-2 text-xs font-semibold text-gray-800 transition hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>

            {/* Login link */}
            <p className="mt-1 text-xs text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-sky-500 hover:underline"
              >
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
