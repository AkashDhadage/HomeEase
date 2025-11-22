import React from "react";
import API from "../../api/axios";

function UserTable({ users, fetchUsers }) { // Accept fetchUsers as a prop
  const handleToggleStatus = async (userId) => {
    try {
      await API.put(`/admin/users/${userId}/status`);
      fetchUsers(); // Refresh the user list
    } catch (error) {
      console.error("Error toggling user status:", error);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      const response = await API.delete(`/admin/users/${userId}`);
      console.log("Delete response:", response.data); // Log the response
      fetchUsers(); // Refresh the user list
    } catch (error) {
      console.error("Error deleting user:", error.response ? error.response.data : error.message);
    }
  };

  return (
    <table className="w-full border mb-4">
      <thead>
        <tr className="bg-gray-200">
          <th className="p-2 border">Name</th>
          <th className="p-2 border">Email</th>
          <th className="p-2 border">Role</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u._id}>
            <td className="p-2 border">{u.name}</td>
            <td className="p-2 border">{u.email}</td>
            <td className="p-2 border">{u.role}</td>
            <td className="p-2 border">
              <button onClick={() => handleToggleStatus(u._id)} className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white mx-2">
                {u.isBlocked ? "Unblock" : "Block"}
              </button>
              <button onClick={() => handleDeleteUser(u._id)} className="ml-2 px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-blue-600 hover:text-white">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;