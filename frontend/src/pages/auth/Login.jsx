import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import "../../App.css";
import { motion } from "framer-motion";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowLeft,
} from "lucide-react";

// ✅ Redux & Router
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/authSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function LoginPage({ onNavigate }) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  // ✅ Handle input changes
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Handle login submit
  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(loginUser(formData))
      .unwrap()
      .then((res) => {
        toast.success("Login successful");

        // ✅ Role-based navigation
        if (res.role === "provider") {
          navigate("/provider/dashboard");
        } else if (res.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/"); // fallback (admin or other role)
        }
      })
      .catch((err) => toast.error(err));
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Left Side - Image */}
      <div className="hidden lg:flex w-full relative overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1659720879195-d5a108231648?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob21lJTIwaW50ZXJpb3IlMjBkZXNpZ258ZW58MXx8fHwxNzU1ODg4MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Modern home interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-violet-900/60 to-indigo-900/80" />

        <motion.div
          className="relative z-10 flex flex-col justify-center p-12 text-white max-w-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">HE</span>
            </div>
            <span className="text-2xl font-bold">HomeEase</span>
          </div>

          <motion.h1
            className="text-4xl font-bold mb-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Welcome Back to HomeEase
          </motion.h1>

          <motion.p
            className="text-xl text-purple-100 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Connect with trusted professionals for all your home service needs.
          </motion.p>

          {/* ✅ Features section (restored + motion) */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {[
              "Verified Service Providers",
              "Instant Booking & Scheduling",
              "Secure Payment Processing",
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.05, x: 5 }}
              >
                <div className="w-8 h-8 bg-purple-500/30 rounded-lg flex items-center justify-center">
                  <span className="text-purple-200">✓</span>
                </div>
                <span className="text-purple-100">{feature}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full flex items-center justify-center p-8 bg-gray-50">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Back button */}
          <motion.button
            onClick={() => navigate("/")}
            className="mb-8 text-gray-600 flex hover:text-purple-600 p-0"
            whileHover={{ x: -3 }}
          >
            <ArrowLeft className="w-4 h-4 mr-2 mt-1" />
            Back to Home
          </motion.button>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <Card className="border-0 shadow-xl rounded-2xl p-7">
              <div className="text-center pb-6 ">
                <p className=" text-4xl text-gray-900 mb-2">
                  Sign In
                </p>
                <p className="text-gray-600 mt-2">
                  Welcome back! Please sign in to your account
                </p>
              </div>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 " />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="pl-10 pt-2 pb-2 ml-1 w-full border-2 border-gray-200 rounded-xl  focus:border-purple-500  focus:ring-purple-900 bg-gray-50" 
                        required autoFocus
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <label htmlFor="password">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="pl-10 pt-2 pb-2 ml-1 border-2 border-gray-200  w-full rounded-xl border-black  focus:border-purple-500 focus:ring-purple-900 bg-gray-50" 
                        required 
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Remember me + Forgot */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="remember" />
                      <label
                        htmlFor="remember"
                        className="text-sm text-gray-600"
                      >
                        Remember me
                      </label>
                    </div>
                    <button
                      type="button"
                      className="text-purple-600 hover:text-purple-700 p-0"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white rounded-xl py-3 shadow-lg"
                    whileTap={{ scale: 0.95 }}
                  >
                    {loading ? "Signing in..." : "Sign In"}
                  </motion.button>

                  {error && (
                    <p className="text-red-500 text-sm mt-2">{error}</p>
                  )}
                </form>

                {/* Separator */}
                

                {/* Signup link */}
                <div className="mt-6 text-center">
                  <span className="text-gray-600">Don't have an account? </span>
                  <button
                    type="button"
                    onClick={() => navigate("/register")}
                    className="text-purple-600 hover:text-purple-700 p-0"
                  >
                    Sign up
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default LoginPage;
