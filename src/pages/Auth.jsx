import { useState } from "react";
import LoginForm from "../components/loginForm";
import SignupForm from "../components/signUpForm";
import { toast } from "react-toastify";
export default function BookingNestAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const credentials = { email: "gab@gmail.com", password: 123456 };
  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Login submitted");
    toast.success("Successfully Signed In!", { position: "top-right" });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Signup submitted");
    toast.success("Successfully Signed Up!", { position: "top-right" });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(./bgPhoto.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      {/* Auth Container */}
      <div className="relative z-10 w-full max-w-md">
        {/* Toggle Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all backdrop-blur-md ${
              isLogin
                ? "bg-indigo-500 text-white shadow-lg"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all backdrop-blur-md ${
              !isLogin
                ? "bg-indigo-500 text-white shadow-lg"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Sign Up
          </button>
        </div>

        <div className="backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">BookingNest</h1>
            <p className="text-indigo-200">
              {isLogin ? "Welcome back!" : "Create your account"}
            </p>
          </div>

          {isLogin ? (
            <LoginForm handleLogin={handleLogin} />
          ) : (
            <SignupForm handleSignup={handleSignup} />
          )}
        </div>
      </div>
    </div>
  );
}
