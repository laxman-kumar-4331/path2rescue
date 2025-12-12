import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { useAdminStore } from "../Store/useAdminStore";
import { Loader, CircleUserRound, Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const { signup, isSigningUp } = useAdminStore();

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const validateForm = () => {
    if (!formData.username.trim())
      return toast.error("Username is required");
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
    signup(formData);
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 flex items-center justify-center overflow-hidden">

      
      {/* Background glow elements */}
      <div className="absolute w-64 h-64 bg-white/10 blur-3xl rounded-full top-8 left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-purple-300/10 blur-2xl rounded-full bottom-10 right-10 animate-bounce"></div>

      {/* Signup Card */}
      <div
        data-aos="zoom-in"
        className="relative z-10 backdrop-blur-xl bg-white/20 border border-white/30 shadow-xl p-8 w-96 rounded-2xl"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <CircleUserRound className="w-14 h-14 text-white drop-shadow-xl" />
          <h1 className="text-3xl font-bold text-white mt-2 tracking-wide">
            Create Account
          </h1>
          <p className="text-white/70 text-sm">Join us today</p>
        </div>

        {/* Form */}
        <form onSubmit={handleForm} className="space-y-5">
            
          {/* Username */}
          <div>
            <label className="block text-white/90 mb-1">Username</label>
            <input
              type="text"
              placeholder="Enter username"
              className="w-full px-3 py-2 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-white outline-none transition-all"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </div>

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

              {/* Eye Icon */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-white/70 hover:text-white"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={isSigningUp}
            className="w-full py-2 bg-white text-indigo-700 font-semibold rounded-xl shadow-lg hover:bg-indigo-50 transition-all flex justify-center"
          >
            {isSigningUp ? (
              <Loader className="size-5 animate-spin" />
            ) : (
              "Create Account"
            )}
          </button>

          {/* Footer */}
          <p className="text-center text-white/80 mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-white font-semibold underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
