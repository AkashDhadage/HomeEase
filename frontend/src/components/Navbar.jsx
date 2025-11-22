import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";

function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">HE</span>
            </div>
            <span className="text-xl font-bold text-gray-900">HomeEase</span>
          </Link>

          {/* Navigation links */}
          <nav className="hidden md:flex space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-purple-600 font-medium"
                    : "text-gray-600 hover:text-purple-600"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-purple-600 font-medium"
                    : "text-gray-600 hover:text-purple-600"
                }`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/booking"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-purple-600 font-medium"
                    : "text-gray-600 hover:text-purple-600"
                }`
              }
            >
              Book Now
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-purple-600 font-medium"
                    : "text-gray-600 hover:text-purple-600"
                }`
              }
            >
              Prices
            </NavLink>
            
            
          </nav>

          {/* Auth actions */}
          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <NavLink
                  to="/login"
                  className="text-gray-600 hover:text-purple-600 hover:bg-gray-300 p-2 rounded-md transition-colors"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 pl-4 pr-4 pt-1 pb-2 rounded-2xl text-white shadow-lg transition-colors"
                >
                  Sign Up
                </NavLink>
              </>
            ) : (
              <>
                <NavLink
                  to={`/${user.role}/dashboard`}
                  className="text-gray-600 hover:text-purple-600 transition-colors"
                >
                  Dashboard
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white shadow-lg px-4 py-1 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
