import React from "react";
import API from "../../api/axios";

function ServiceProviderTable({ serviceProviders, fetchServiceProviders }) {
  const handleToggleVerification = async (providerId) => {
    try {
      await API.put(`/admin/service-providers/${providerId}/verify`);
      fetchServiceProviders(); // Refresh the service provider list
    } catch (error) {
      console.error("Error toggling provider verification:", error);
    }
  };

  const handleDeleteProvider = async (providerId) => {
    try {
      await API.delete(`/admin/service-providers/${providerId}`);
      fetchServiceProviders(); // Refresh the service provider list
    } catch (error) {
      console.error("Error deleting provider:", error);
    }
  };

  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2 border">Name</th>
          <th className="p-2 border">Service</th>
          <th className="p-2 border">Price</th>
          <th className="p-2 border">Location</th>
          <th className="p-2 border">Status</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {serviceProviders.map((sp) => (
          <tr key={sp._id}>
            <td className="p-2 border">{sp.name}</td>
            <td className="p-2 border">{sp.service}</td>
            <td className="p-2 border">{sp.price}</td>
            <td className="p-2 border">{sp.location}</td>
            <td className="p-2 border">{sp.isVerified ? "Verified" : "Unverified"}</td>
            <td className="p-2 border">
              <button type="button" onClick={() => handleToggleVerification(sp._id)} className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white ml-2">
                {sp.isVerified ? "Reject" : "Verify"}
              </button>
              <button onClick={() => handleDeleteProvider(sp._id)} className="px-4 py-2 border border-blue-600 text-red-600 rounded-lg hover:bg-red-600 hover:text-white ml-2">
                Remove
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ServiceProviderTable;