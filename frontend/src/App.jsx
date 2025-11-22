import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Auth pages
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Layout from "./pages/customer/Layout";
// Dashboards
import CustomerDashboard from "./pages/customer/CustomerDashbor";
import ProviderDashboard from "./pages/provier/ProviderDashbord";
import AdminDashboard from "./pages/admin/AdminDashbord";

// Public pages
import Home from "./pages/customer/Home";
import Services from "./pages/customer/Services";
import BookNow from "./pages/customer/BookNow";

// Route guards
import RoleRoute from "./components/RoleRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import BookNowPage from "./pages/customer/BookNow";
import PricingPage from "./pages/customer/Pricing";

// 🔹 PublicRoute wrapper (blocks auth pages if logged in)
function PublicRoute({ children }) {
  const { user } = useSelector((state) => state.auth);

  if (user) {
    // Redirect logged-in users to their dashboard
    if (user.role === "customer") return <Navigate to="/" />;
    if (user.role === "provider") return <Navigate to="/provider/dashboard" />;
    if (user.role === "admin") return <Navigate to="/admin/dashboard" />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Layout />} >
        <Route index element={<Home/>} />
        <Route path="/services" element={<Services />} />
        <Route path="/services" element={<BookNow />} />
        <Route path="/booking" element={<BookNowPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        </Route>

        {/* Auth Pages (blocked if logged in) */}
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Customer */}
        <Route
          path="/customer/dashboard"
          element={
            <RoleRoute role="customer">
              <CustomerDashboard />
            </RoleRoute>
          }
        />

        {/* Provider */}
        <Route
          path="/provider/dashboard"
          element={
            <RoleRoute role="provider">
              <ProviderDashboard />
            </RoleRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <RoleRoute role="admin">
              <AdminDashboard />
            </RoleRoute>
          }
        />

        {/* Catch-all: redirect unknown routes to Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Toastify */}
      <ToastContainer position="top-center" autoClose={3000} />
    </Router>
  );
}

export default App;
