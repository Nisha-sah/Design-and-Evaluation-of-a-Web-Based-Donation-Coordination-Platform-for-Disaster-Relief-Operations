import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  //Password visibility state
  const [showPassword, setShowPassword] = useState(false);

  // Define the missing submit handler
  const formSubmitHandler = (e) => {
    e.preventDefault();
    alert("Login successful!");
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      {/* Bigger teal frame/border around the small card */}
      <div className="w-full max-w-2xl rounded-lg bg-[#288f80] p-14 shadow-lg">
        {/* White card inside */}
        <div className="mx-auto max-w-md rounded-md bg-white px-6 py-7 shadow-md">
          <h1 className="mb-5 text-left text-xl font-bold text-gray-900">
            Welcome back
          </h1>
          <form onSubmit={formSubmitHandler} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-700">
                Email ID
              </label>
              <input
                type="text"
                name="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full rounded border border-gray-400 bg-white px-3 py-2 text-xs text-gray-800 placeholder-gray-400 outline-none focus:border-[#288f80] focus:ring-1 focus:ring-[#288f80]"
              />
            </div>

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

            <div className="flex items-center justify-between text-xs text-gray-600">
              <p>Remember me</p>
              <p className="cursor-pointer text-sky-500 hover:underline">
                Forget Password ?
              </p>
            </div>

            <button
              type="submit"
              className="mt-2 cursor-pointer rounded bg-black px-5 py-2 text-xs font-semibold text-white transition hover:bg-gray-800"
            >
              Login
            </button>

            <p className="mt-1 text-xs text-gray-600">
              Don't have an account?{" "}
              <a
                href="/register"
                className="font-medium text-sky-500 hover:underline"
              >
                Register{" "}
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
