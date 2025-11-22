import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/authSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "../ui/Card";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Mail, Lock, User, Phone, ArrowLeft } from "lucide-react";

function SignUpPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
    service: "", // New field for provider
    price: "",   // New field for provider
    location: "", // New field for provider
  });

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle sign up submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);

    dispatch(registerUser(formData))
      .unwrap()
      .then((res) => {
        toast.success("Registered successfully");

        // Role-based navigation
        if (res.role === "provider") {
          navigate("/provider/dashboard");
        } else {
          navigate("/customer/dashboard");
        }
      })
      .catch((err) => toast.error(err));
  };

  return (
    <div className="min-h-screen flex w-full">
      {/* Left Side - Image + Features */}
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
            Join HomeEase Today
          </motion.h1>

          <motion.p
            className="text-xl text-purple-100 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Create your account and get access to trusted home service
            professionals.
          </motion.p>

          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {[
              "Free Account Setup",
              "24/7 Customer Support",
              "Satisfaction Guarantee",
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

      {/* Right Side - Sign Up Form */}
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
            <Card className="border-0 shadow-xl rounded-2xl ">
              <CardHeader className="text-center ">
                <div className="text-4xl text-gray-900 mb-2">
                  Create Account
                </div>
                <p className="text-gray-600">
                  Join thousands of satisfied HomeEase customers
                </p>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="pl-10 w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                        required autoFocus
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="pl-10 w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone">Phone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 12345-67890"
                        className="pl-10 w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                        required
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
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a strong password"
                        className="pl-10 w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                        required
                      />
                    </div>
                  </div>

                  {/* Role */}
                  <div className="space-y-2">
                    <label htmlFor="role">Account Type</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="p-2 w-full border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                    >
                      <option value="customer">Customer</option>
                      <option value="provider">Provider</option>
                    </select>
                  </div>

                  {/* Provider Fields */}
                  {formData.role === "provider" && (
                    <>
                      <div className="space-y-2">
                        <label htmlFor="service">Service</label>
                        <input
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          placeholder="e.g., Electrician, Plumber"
                          className="w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="price">Price</label>
                        <input
                          id="price"
                          name="price"
                          type="text"
                          value={formData.price}
                          onChange={handleChange}
                          placeholder="e.g., 1000"
                          className="w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="location">Location</label>
                        <input
                          id="location"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          placeholder="Your service location"
                          className="w-full p-2 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-purple-900 bg-gray-50"
                          required
                        />
                      </div>
                    </>
                  )}

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white rounded-xl py-3 shadow-lg"
                    whileTap={{ scale: 0.95 }}
                  >
                    {loading ? "Signing up..." : "Create Account"}
                  </motion.button>

                  {error && (
                    <p className="text-red-500 text-sm mt-2">{error}</p>
                  )}
                </form>

                {/* Already have account */}
                <div className="mt-6 text-center">
                  <span className="text-gray-600">Already have an account? </span>
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="text-purple-600 hover:text-purple-700 p-0"
                  >
                    Sign in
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

export default SignUpPage;