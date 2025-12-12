import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useAdminStore } from "../Store/useAdminStore";
import { Loader, CircleUserRound, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const { login, isLoggingIn } = useAdminStore();

  const validateForm = () => {
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email))
      return toast.error("Enter a valid email");
    if (!formData.password.trim())
      return toast.error("Password is required");
    if (formData.password.length < 6)
      return toast.error("Password must be at least 6 characters");
    return true;
  };

  const handleForm = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    login(formData);
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex items-center justify-center overflow-hidden">

      {/* Background circles */}
      <div className="absolute w-64 h-64 bg-white/10 blur-3xl rounded-full top-10 left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-blue-300/10 blur-2xl rounded-full bottom-10 right-10 animate-bounce"></div>

      {/* Login Card */}
      <div
        data-aos="zoom-in"
        className="relative z-10 backdrop-blur-xl bg-white/20 border border-white/30 shadow-xl p-8 w-96 rounded-2xl"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <CircleUserRound className="w-14 h-14 text-white drop-shadow-xl" />
          <h1 className="text-3xl font-bold text-white mt-2 tracking-wide">
            Welcome Back
          </h1>
          <p className="text-white/70 text-sm">Login to continue</p>
        </div>

        {/* Form */}
        <form onSubmit={handleForm} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-white/90 mb-1">Email</label>
            <input
              type="email"
              placeholder="example@gmail.com"
              className="w-full px-3 py-2 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-white outline-none transition-all"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-white/90 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full px-3 py-2 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-white outline-none transition-all"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-white/70 hover:text-white"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoggingIn}
            className="w-full py-2 bg-white text-blue-600 font-semibold rounded-xl shadow-lg hover:bg-blue-50 transition-all flex justify-center"
          >
            {isLoggingIn ? (
              <Loader className="size-5 animate-spin" />
            ) : (
              "Login"
            )}
          </button>

          {/* Footer Text */}
          <p className="text-center text-white/80 mt-4">
            Don't have an account?{" "}
            <Link to="/signup" className="text-white font-semibold underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
