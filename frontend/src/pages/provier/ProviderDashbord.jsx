import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection
import API from "../../api/axios";
import { logout } from "../../redux/authSlice";
import { useSelector, useDispatch } from "react-redux";

function ProviderDashboard() {
  const dispatch = useDispatch();

  const [bookings, setBookings] = useState([]);
  const [summary, setSummary] = useState({
    totalBookings: 0,
    earnings: 0,
    avgRating: "0.00",
  });

  const [activeView, setActiveView] = useState("dashboard"); // dashboard | bookings | earnings | profile
  const openBooking = (b) => setSelectedBooking(b);
  const closeBooking = () => setSelectedBooking(null);
  const [selectedBooking, setSelectedBooking] = useState(null);

  // provider profile state (loaded from backend)
  const [provider, setProvider] = useState({
    user: "",
    name: "",
    service: "",
    rating: 0,
    reviews: 0,
    price: "",
    location: "",
    image: "",
    isVerified: false,
    documents: [],
  });

  const [profileImageFile, setProfileImageFile] = useState(null);
  const [validDocumentFiles, setValidDocumentFiles] = useState([]); // New state for valid documents
  const [savingProfile, setSavingProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  
  const navigate = useNavigate(); // Initialize useNavigate for redirection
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
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const [bookingsRes, dashboardRes, profileRes] = await Promise.all([
          API.get("/provider/bookings"),
          API.get("/provider/dashboard"),
          API.get("/provider/profile"),
        ]);

        setBookings(bookingsRes.data || []);
        setSummary(dashboardRes.data || summary);
        // profile endpoint expected to return provider object
        if (profileRes.data) {
          setProvider((p) => ({ ...p, ...profileRes.data }));
        }
      } catch (err) {
        console.error(err);
        setMessage({ type: "error", text: err.response?.data?.message || err.message });
      } finally {
        setLoading(false);
      }
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBookingUpdate = async (id, status) => {
    try {
      await API.put(`/provider/bookings/${id}/status`, { status });
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status } : b)));
      setMessage({ type: "success", text: `Booking ${status}` });
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: err.response?.data?.message || "Failed to update booking" });
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProvider((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0] || null;
    setProfileImageFile(file);
    if (file) {
      // preview locally
      const url = URL.createObjectURL(file);
      setProvider((p) => ({ ...p, image: url }));
    }
  };

  const handleDocumentSelect = (e) => {
    const files = Array.from(e.target.files);
    setValidDocumentFiles(files);
  };

  const handleProfileSave = async (e) => {
  e.preventDefault();
  setSavingProfile(true);
  setMessage(null);
  try {
    const payload = new FormData();
    payload.append("name", provider.name);
    payload.append("service", provider.service);
    payload.append("price", provider.price);
    payload.append("location", provider.location);

    if (profileImageFile) {
      payload.append("image", profileImageFile);
    }

    validDocumentFiles.forEach((file) => {
      payload.append("documents", file);
    });

    // ✅ Debug: log real FormData contents
    for (let [key, value] of payload.entries()) {
      console.log(key, value);
    }

    const res = await API.put("/provider/profile", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    setProvider((p) => ({ ...p, ...res.data }));
    setMessage({ type: "success", text: "Profile updated successfully" });
  } catch (err) {
    console.error("Profile Update Error:", err.response?.data || err.message);
    setMessage({ type: "error", text: err.response?.data?.message || "Failed to update profile" });
  } finally {
    setSavingProfile(false);
  }
};

  const handleLogout = () => {
    dispatch(logout());
    console.log("logout")
    navigate("/login");
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-4">
        <div className="mb-6">
          <img
            src={provider.image || "/placeholder-provider.png"}
            alt="provider"
            className="w-20 h-20 rounded-full object-cover mb-2"
          />
          <div className="font-semibold">{provider.name || "Provider Name"}</div>
          <div className="text-sm text-gray-500">{provider.service || "Provider Name"}</div>
          <div className="text-xs text-gray-400">Rating: {provider.rating} ({provider.reviews} reviews)</div>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => setActiveView("dashboard")}
            className={`w-full text-left px-3 py-2 rounded ${activeView === "dashboard" ? "bg-gray-100" : ""}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveView("bookings")}
            className={`w-full text-left px-3 py-2 rounded ${activeView === "bookings" ? "bg-gray-100" : ""}`}
          >
            Bookings
          </button>
          <button
            onClick={() => setActiveView("earnings")}
            className={`w-full text-left px-3 py-2 rounded ${activeView === "earnings" ? "bg-gray-100" : ""}`}
          >
            Earnings
          </button>
          <button
            onClick={() => setActiveView("profile")}
            className={`w-full text-left px-3 py-2 rounded ${activeView === "profile" ? "bg-gray-100" : ""}`}
          >
            Edit Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded bg-red-500 text-white"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-50">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Provider Panel</h1>
          <div className={`text-sm px-2 text-white font-bold ${provider.isVerified ? "bg-green-500":"bg-red-500"}`}>Status: {provider.isVerified ? "Verified" : "Unverified"}</div>
        </header>

        {message && (
          <div
            className={`mb-4 p-3 rounded ${message.type === "error" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}
          >
            {message.text}
          </div>
        )}

        {activeView === "dashboard" && (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-white rounded shadow">
                <div className="text-sm text-gray-500">Total Bookings</div>
                <div className="text-2xl font-semibold">{bookings.length}</div>
              </div>
              <div className="p-4 bg-white rounded shadow">
                <div className="text-sm text-gray-500">Earnings</div>
                <div className="text-2xl font-semibold">₹{summary.earnings}</div>
              </div>
              <div className="p-4 bg-white rounded shadow">
                <div className="text-sm text-gray-500">Avg Rating</div>
                <div className="text-2xl font-semibold">{summary.avgRating}</div>
              </div>
            </div>

            {/* Recent bookings preview */}
            <section className="bg-white rounded shadow p-4">
              <h2 className="font-semibold mb-3">Recent Bookings</h2>
              {bookings.length === 0 ? (
                <div className="text-sm text-gray-500">No bookings yet.</div>
              ) : (
                <div className="space-y-3">
                  {bookings.slice(0, 5).map((b) => (
                    <div key={b._id} className="flex items-center justify-between border rounded p-3">
                      <div>
                        <div className="font-medium">{b.customer?.name || "Customer"}</div>
                        <div className="text-sm text-gray-500">{b.service?.name} — {new Date(b.date).toLocaleString()}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm">{b.status}</div>
                        {b.status === "pending" && (
                          <>
                            <button
                              onClick={() => handleBookingUpdate(b._id, "accepted")}
                              className="bg-green-500 text-white text-sm px-2 py-1 rounded"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleBookingUpdate(b._id, "rejected")}
                              className="bg-red-500 text-white text-sm px-2 py-1 rounded"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {b.status === "accepted" && (
                          <>
                            <button
                              onClick={() => handleBookingUpdate(b._id, "completed")}
                              className="bg-green-500 text-white text-sm px-2 py-1 rounded"
                            >
                              Compete
                            </button>
                            <button
                              onClick={() => handleBookingUpdate(b._id, "cancelled")}
                              className="bg-red-500 text-white text-sm px-2 py-1 rounded"
                            >
                              Cancell
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeView === "bookings" && (
          <section className="bg-white rounded shadow p-4">
            <h2 className="font-semibold mb-3">All Bookings</h2>
            {bookings.length === 0 ? (
              <div className="text-sm text-gray-500">No bookings assigned yet.</div>
            ) : (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 border">Customer</th>
                    <th className="p-2 border">Service</th>
                    <th className="p-2 border">Date & Time</th>
                    <th className="p-2 border">Status</th>
                    <th colSpan={3} className="p-2 border">Action</th>
                  </tr>
                </thead>
               <tbody>
  {bookings.map((b) => (
    <tr key={b._id}>
      <td className="p-2 border">{b.customer?.name}</td>
      <td className="p-2 border">{b.service?.name || "N/A"}</td>
      <td className="p-2 border">{new Date(b.date).toLocaleDateString("en-GB")} {b.timeSlot}</td>
      <td className="p-2 border">{b.status}</td>
      <td className="p-2 border text-center">
        {b.status === "pending" && (
          <>
            <button
              onClick={() => handleBookingUpdate(b._id, "accepted")}
              className="bg-green-500 text-white px-2 py-1  rounded"
            >
              Accept
            </button>
            
          </>
        )}
        {b.status === "accepted" && (
                          <>
                            <button
                              onClick={() => handleBookingUpdate(b._id, "completed")}
                              className="bg-green-500 text-white text-sm px-2 py-1  rounded"
                            >
                              Complete
                            </button>
                            
                          </>
                        )}
      </td>
      <td className="p-2 border text-center">
        {
          (b.status !== "rejected" && b.status !== "completed") && <>
           <button
                              onClick={() => handleBookingUpdate(b._id, "rejected")}
                              className="bg-red-500 text-white text-sm px-2 py-1 rounded"
                            >
                              Reject
                            </button>
          </>
        }
       
      </td>
      <td className="p-2 border text-center">
       <button
                        onClick={() => openBooking(b)}
                        className="px-3 py-2 rounded-md border border-gray-200 text-sm hover:bg-gray-50"
                      >
                        View
                      </button>
      </td>
    </tr>
  ))}
</tbody>

              </table>
            )}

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
                <div className="mt-1">{selectedBooking.date}{selectedBooking?.timeSlot}</div>
              </div>
              <div>
                <div className="font-medium">Price</div>
                <div className="mt-1">₹{selectedBooking.price || "-"}</div>
              </div>
              <div className="font-medium">
                <div className="font-medium">Status</div>
                <div className="mt-1"><span className={`px-3 py-1 rounded-full text-sm ${statusColor(selectedBooking.status)}`}>{selectedBooking.status}</span></div>
              </div>
              <div className="font-medium">
                <div className="font-medium">Address</div>
                <div className="mt-1"><span className={`px-3 py-1 rounded-full text-sm `}>{selectedBooking.address}</span></div>
              </div>
              <div className="font-medium">
                <div className="font-medium">Description / Notes</div>
                <div className="mt-1 text-gray-600">{selectedBooking.notes || selectedBooking.description || "No additional details."}</div>
              </div>
              <div className="font-medium">
                <div className="font-medium">City</div>
                <div className="mt-1 text-gray-600">{selectedBooking.city || "No additional details."}</div>
              </div>
              <div className="font-medium">
                <div className="font-medium">Phone</div>
                <div className="mt-1 text-gray-600">{selectedBooking.phone || "No additional details."}</div>
              </div>
              <div className="font-medium">
                <div className="font-medium">ZipCode</div>
                <div className="mt-1 text-gray-600">{selectedBooking.zipCode ||  "No additional details."}</div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button onClick={closeBooking} className="px-4 py-2 rounded-md border border-gray-200">Close</button>
            </div>
          </div>
        </div>
      )}

          </section>
        )}

        {activeView === "earnings" && (
          <section className="bg-white rounded shadow p-4">
            <h2 className="font-semibold mb-3">Earnings Summary</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded">
                <div className="text-sm text-gray-500">Total Earnings</div>
                <div className="text-2xl font-semibold">₹{summary.earnings}</div>
              </div>
              <div className="p-4 bg-gray-50 rounded">
                <div className="text-sm text-gray-500">Completed Bookings</div>
                <div className="text-2xl font-semibold">{bookings.filter((b) => b.status === "completed").length}</div>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="font-medium mb-2">Payment History (preview)</h3>
              <div className="text-sm text-gray-500">Full payment history endpoint not implemented — wire backend to /provider/payments</div>
            </div>
          </section>
        )}

        {activeView === "profile" && (
          <section className="bg-white rounded shadow p-4 max-w-2xl">
            <h2 className="font-semibold mb-3">Edit Profile</h2>
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Name</label>
                <input
                  name="name"
                  value={provider.name}
                  onChange={handleProfileChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Service</label>
                <input
                  name="service"
                  value={provider.service}
                  onChange={handleProfileChange}
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium">Price (display)</label>
                  <input
                    name="price"
                    value={provider.price}
                    onChange={handleProfileChange}
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Location</label>
                  <input
                    name="location"
                    value={provider.location}
                    onChange={handleProfileChange}
                    className="w-full border px-3 py-2 rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Profile Image</label>
                <input type="file" accept="image/*" onChange={handleImageSelect} />
                {provider.image && (
                  <img src={provider.image} alt="preview" className="w-24 h-24 object-cover rounded mt-2" />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium">Valid Documents</label>
                <input type="file" accept=".pdf,.doc,.docx,.jpg,.png" multiple onChange={handleDocumentSelect} />
                <p className="text-sm text-gray-500">Upload valid documents (PDF, DOC, JPG, PNG)</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
                >
                  {savingProfile ? "Saving..." : "Save Profile"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    // reset preview file selection
                    setProfileImageFile(null);
                    setValidDocumentFiles([]);
                    setMessage(null);
                    // re-fetch profile to discard unsaved changes
                    API.get("/provider/profile").then((res) => {
                      setProvider((p) => ({ ...p, ...res.data }));
                    });
                  }}
                  className="px-4 py-2 rounded border"
                >
                  Reset
                </button>
              </div>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}

export default ProviderDashboard;