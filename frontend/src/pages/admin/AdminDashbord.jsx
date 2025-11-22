import { useEffect, useState } from "react";
import API from "../../api/axios";
import UserTable from "./UserTable";
import ServiceProviderTable from "./ServiceProviderTable";
import ServiceForm from "./ServiceForm"; // Import the ServiceForm component
import { logout } from "../../redux/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { Link } from "react-router-dom"; // Import Link for navigation

function AdminDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // Initialize useNavigate
  const [activeTab, setActiveTab] = useState("users"); // State to manage active tab
  const [users, setUsers] = useState([]);
  const [serviceProviders, setServiceProviders] = useState([]);

  useEffect(() => {
    fetchUsers();
    fetchServiceProviders();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchServiceProviders = async () => {
    try {
      const res = await API.get("/admin/service-providers");
      setServiceProviders(res.data.serviceProviders);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="flex">
      {/* Sidebar */}
      <nav className="w-1/4 bg-gray-800 text-white h-screen p-4">
        <h2 className="text-lg font-bold mb-4">Admin Panel</h2>
        <ul>
          <li>
            <Link to="#" onClick={() => setActiveTab("users")} className={`block py-2 px-4 ${activeTab === "users" ? "bg-gray-700" : ""}`}>
              All Users
            </Link>
          </li>
          <li>
            <Link to="#" onClick={() => setActiveTab("providers")} className={`block py-2 px-4 ${activeTab === "providers" ? "bg-gray-700" : ""}`}>
              All Providers
            </Link>
          </li>
          <li>
            <Link to="#" onClick={() => setActiveTab("services")} className={`block py-2 px-4 ${activeTab === "services" ? "bg-gray-700" : ""}`}>
              Services
            </Link>
          </li>
          <li>
            <Link to="#" onClick={() => setActiveTab("bookings")} className={`block py-2 px-4 ${activeTab === "bookings" ? "bg-gray-700" : ""}`}>
              Bookings
            </Link>
          </li>
          <li>
            <Link to="#" onClick={() => setActiveTab("earnings")} className={`block py-2 px-4 ${activeTab === "earnings" ? "bg-gray-700" : ""}`}>
              Earnings
            </Link>
          </li>
          <li>
            <Link to="#" onClick={() => setActiveTab("profile")} className={`block py-2 px-4 ${activeTab === "profile" ? "bg-gray-700" : ""}`}>
              Profile
            </Link>
          </li>
        </ul>
        <button onClick={handleLogout} className="mt-4 bg-red-500 text-white px-4 py-2 rounded">
          Logout
        </button>
      </nav>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <h1 className="text-xl font-bold mb-4">Admin Dashboard</h1>
        {activeTab === "users" && (
          <>
            <h2 className="text-lg font-semibold mb-2">User Management</h2>
            <UserTable users={users} fetchUsers={fetchUsers} /> {/* Pass fetchUsers to UserTable */}
          </>
        )}
        {activeTab === "providers" && (
          <>
            <h2 className="text-lg font-semibold mb-2">Service Provider Management</h2>
            <ServiceProviderTable serviceProviders={serviceProviders} fetchServiceProviders={fetchServiceProviders} />
          </>
        )}
        {activeTab === "services" && (
          <ServiceForm /> // Integrate the ServiceForm component here
        )}
        {activeTab === "bookings" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Bookings</h2>
            {/* Add your bookings component here */}
          </div>
        )}
        {activeTab === "earnings" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Earnings</h2>
            {/* Add your earnings component here */}
          </div>
        )}
        {activeTab === "profile" && (
          <div>
            <h2 className="text-lg font-semibold mb-2">Profile</h2>
            {/* Add your profile component here */}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
