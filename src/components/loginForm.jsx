import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm({ handleLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      {/* Email Field */}
      <div className="relative">
        <input
          type="email"
          required
          id="email"
          onFocus={() => setEmailFocused(true)}
          onBlur={(e) => setEmailFocused(e.target.value !== "")}
          className="w-full px-4 pt-5 pb-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent peer"
          placeholder="Email"
        />
        <label
          htmlFor="email"
          className={`absolute left-4 transition-all duration-200 text-white/70 ${
            emailFocused
              ? "text-xs -top-2 bg-indigo-500 px-2 rounded"
              : "text-base top-3.5"
          }`}
        >
          Email
        </label>
      </div>

      {/* Password Field */}
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          required
          id="password"
          onFocus={() => setPasswordFocused(true)}
          onBlur={(e) => setPasswordFocused(e.target.value !== "")}
          className="w-full px-4 pt-5 pb-2 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent peer"
          placeholder="Password"
        />
        <label
          htmlFor="password"
          className={`absolute left-4 transition-all duration-200 text-white/70 ${
            passwordFocused
              ? "text-xs -top-2 bg-indigo-500 px-2 rounded"
              : "text-base top-3.5"
          }`}
        >
          Password
        </label>

        {/* Eye toggle */}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-3.5 text-white/70 hover:text-white"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {/* Remember me + Forgot password */}
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center text-white cursor-pointer">
          <input type="checkbox" className="mr-2 rounded" />
          Remember me
        </label>
        <a href="#" className="text-indigo-300 hover:text-indigo-200">
          Forgot password?
        </a>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="w-full py-3 px-6 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105"
      >
        Login
      </button>
    </form>
  );
}
