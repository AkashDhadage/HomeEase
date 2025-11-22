import { useState, useEffect } from "react";
import API from "../../api/axios";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function CustomerDashboard() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchBookings();
  }, []);

  const fetchProfile = async () => {
    setLoadingProfile(true);
    try {
      // try common endpoints (fall back if route mounted differently)
      let res;
      try {
        res = await API.get("/customer/getCustomerProfile");
      } catch (err) {
        res = await API.get("/customer/getCustomerProfile");
      }
      setProfile(res.data);
    } catch (err) {
      console.error("Failed to load profile:", err);
    } finally {
      setLoadingProfile(false);
    }
  };

  const fetchBookings = async () => {
    setLoadingBookings(true);
    try {
      const res = await API.get("/customer/bookings");
      // ensure bookings are in array and map populated fields safely
      const data = Array.isArray(res.data) ? res.data : (res.data.bookings || []);
      setBookings(
        data.map((b) => ({
          ...b,
          serviceName: b.service && (b.service.name || b.service),
          providerName: b.provider && (b.provider.name || b.provider),
        }))
      );
    } catch (err) {
      console.error("Failed to load bookings:", err);
    } finally {
      setLoadingBookings(false);
    }
  };

  const openBooking = (b) => setSelectedBooking(b);
  const closeBooking = () => setSelectedBooking(null);

  const handleRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchProfile(), fetchBookings()]);
    setRefreshing(false);
    toast.success("Refreshed");
  };

  const formatDate = (iso) => {
    if (!iso) return "-";
    try {
      const d = new Date(iso);
      return d.toLocaleDateString() + " • " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return iso;
    }
  };

  const statusColor = (status) => {
    switch ((status || "").toLowerCase()) {
      case "accepted":
        return "bg-green-100 text-green-800";
      case "rejected":
      case "cancelled":
      case "rejected_by_provider":
        return "bg-red-100 text-red-800";
      case "pending":
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">My Dashboard</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/customer/profile")}
              className="px-4 py-2 rounded-full border border-gray-200 bg-white text-gray-700 hover:shadow"
            >
              Edit Profile
            </button>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="px-4 py-2 rounded-full bg-violet-600 text-white hover:opacity-90"
            >
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
          {/* Profile */}
          <aside className="col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                  {profile && profile.name ? profile.name.split(" ").map(s => s[0]).slice(0,2).join("") : "U"}
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{profile?.name || "User"}</h2>
                  <p className="text-sm text-gray-500">{profile?.email || "-"}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-700">
                <div>
                  <span className="font-medium">Role: </span>{profile?.role || "customer"}
                </div>
                {profile?.service && (
                  <div>
                    <span className="font-medium">Service: </span>{profile.service}
                  </div>
                )}
                {profile?.location && (
                  <div>
                    <span className="font-medium">Location: </span>{profile.location}
                  </div>
                )}
                {profile?.phone && (
                  <div>
                    <span className="font-medium">Phone: </span>{profile.phone}
                  </div>
                )}
              </div>

              <div className="mt-6">
                <button
                  onClick={() => navigate("/customer/book")}
                  className="w-full text-center px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-500 text-white"
                >
                  Book New Service
                </button>
              </div>
            </div>
          </aside>

          {/* Bookings list */}
          <main className="col-span-2">
            <div className="bg-white p-6 rounded-2xl shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">My Bookings</h3>
                <div className="text-sm text-gray-500">{loadingBookings ? "Loading..." : `${bookings.length} bookings`}</div>
              </div>

              <div className="space-y-4">
                {bookings.length === 0 && !loadingBookings && (
                  <div className="text-center py-16 text-gray-500">
                    You have no bookings yet. Book a service to get started.
                  </div>
                )}

                {bookings.map((b) => (
                  <article key={b._id} className="border border-gray-100 rounded-xl p-4 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-gray-900">{b.serviceName || "Service"}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor(b.status)}`}>
                              {b.status || "pending"}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{b.providerName ? `Provider: ${b.providerName}` : "Provider: -"} </p>
                          <p className="text-sm text-gray-600 mt-2">{b.notes || b.description || "No description provided."}</p>
                        </div>
                        <div className="text-right ml-4">
                          <div className="text-sm text-gray-700 font-semibold">₹{b.price || "-"}</div>
                          <div className="text-xs text-gray-500 mt-2">{formatDate(b.date)}</div>
                        </div>
                      </div>
                    </div>

                    <div className="ml-4 flex flex-col items-end gap-2">
                      <button
                        onClick={() => openBooking(b)}
                        className="px-3 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50"
                      >
                        View
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Booking details modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-full max-w-2xl p-6 rounded-2xl shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{selectedBooking.serviceName || "Service"}</h3>
                <p className="text-sm text-gray-500">With {selectedBooking.providerName || "Provider"}</p>
              </div>
              <button onClick={closeBooking} className="text-gray-500 hover:text-gray-800">Close</button>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <div className="font-medium">Date & Time</div>
                <div className="mt-1">{selectedBooking.date} {selectedBooking?.timeSlot}</div>
              </div>
              <div>
                <div className="font-medium">Price</div>
                <div className="mt-1">₹{selectedBooking.price || "-"}</div>
              </div>
              <div className="md:col-span-2">
                <div className="font-medium">Status</div>
                <div className="mt-1"><span className={`px-3 py-1 rounded-full text-sm ${statusColor(selectedBooking.status)}`}>{selectedBooking.status}</span></div>
              </div>
              <div className="md:col-span-2">
                <div className="font-medium">Description / Notes</div>
                <div className="mt-1 text-gray-600">{selectedBooking.notes || selectedBooking.description || "No additional details."}</div>
              </div>
              <div className="md:col-span-2">
                <div className="font-medium">Address </div>
                <div className="mt-1 text-gray-600">{selectedBooking.address || "No additional details."}</div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeBooking} className="px-4 py-2 rounded-md border border-gray-200">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerDashboard;
