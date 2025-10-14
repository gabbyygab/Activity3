import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function SignupForm({ handleSignup }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focused, setFocused] = useState({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const handleFocus = (field) =>
    setFocused((prev) => ({ ...prev, [field]: true }));
  const handleBlur = (e, field) =>
    setFocused((prev) => ({
      ...prev,
      [field]: e.target.value !== "",
    }));

  return (
    <form onSubmit={handleSignup} className="space-y-6">
      {/* Full Name */}
      <div className="relative">
        <input
          id="fullName"
          type="text"
          required
          onFocus={() => handleFocus("fullName")}
          onBlur={(e) => handleBlur(e, "fullName")}
          placeholder="Full Name"
          className="w-full px-4 pt-5 pb-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent peer"
        />
        <label
          htmlFor="fullName"
          className={`absolute left-4 transition-all duration-200 text-white/70 ${
            focused.fullName
              ? "text-xs -top-2 bg-indigo-500 px-2 rounded"
              : "text-base top-3.5"
          }`}
        >
          Full Name
        </label>
      </div>

      {/* Email */}
      <div className="relative">
        <input
          id="email"
          type="email"
          required
          onFocus={() => handleFocus("email")}
          onBlur={(e) => handleBlur(e, "email")}
          placeholder="Email"
          className="w-full px-4 pt-5 pb-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent peer"
        />
        <label
          htmlFor="email"
          className={`absolute left-4 transition-all duration-200 text-white/70 ${
            focused.email
              ? "text-xs -top-2 bg-indigo-500 px-2 rounded"
              : "text-base top-3.5"
          }`}
        >
          Email
        </label>
      </div>

      {/* Password */}
      <div className="relative">
        <input
          id="password"
          type={showPassword ? "text" : "password"}
          required
          onFocus={() => handleFocus("password")}
          onBlur={(e) => handleBlur(e, "password")}
          placeholder="Password"
          className="w-full px-4 pt-5 pb-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent peer"
        />
        <label
          htmlFor="password"
          className={`absolute left-4 transition-all duration-200 text-white/70 ${
            focused.password
              ? "text-xs -top-2 bg-indigo-500 px-2 rounded"
              : "text-base top-3.5"
          }`}
        >
          Password
        </label>
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-3.5 text-white/70 hover:text-white"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {/* Confirm Password */}
      <div className="relative">
        <input
          id="confirmPassword"
          type={showConfirmPassword ? "text" : "password"}
          required
          onFocus={() => handleFocus("confirmPassword")}
          onBlur={(e) => handleBlur(e, "confirmPassword")}
          placeholder="Confirm Password"
          className="w-full px-4 pt-5 pb-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent peer"
        />
        <label
          htmlFor="confirmPassword"
          className={`absolute left-4 transition-all duration-200 text-white/70 ${
            focused.confirmPassword
              ? "text-xs -top-2 bg-indigo-500 px-2 rounded"
              : "text-base top-3.5"
          }`}
        >
          Confirm Password
        </label>
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-3 top-3.5 text-white/70 hover:text-white"
        >
          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {/* Terms & Conditions */}
      <label className="flex items-start text-white text-sm cursor-pointer">
        <input type="checkbox" required className="mr-2 mt-1 rounded" />
        <span>
          I agree to the{" "}
          <a href="#" className="text-indigo-300 hover:text-indigo-200">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-indigo-300 hover:text-indigo-200">
            Privacy Policy
          </a>
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-3 px-6 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105"
      >
        Sign Up
      </button>
    </form>
  );
}
