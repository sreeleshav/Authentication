
import React from "react";
import { useAuth } from "../Contexts/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading user information...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Welcome to Dashboard
        </h1>

        <div className="flex flex-col items-center mb-6">

          {user.avatar ? (
            <img
              src={user.avatar}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover mb-4"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold text-blue-600 mb-4">
              {user.fullName?.charAt(0).toUpperCase()}
            </div>
          )}

          <h2 className="text-2xl font-semibold">
            {user.fullName}
          </h2>

          <p className="text-gray-500">
            @{user.username}
          </p>

        </div>

        <div className="border-t pt-5 space-y-4">

          <div>
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="font-medium">{user.fullName}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Username</p>
            <p className="font-medium">{user.username}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="font-medium">{user.email}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Account Created</p>
            <p className="font-medium">
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString()
                : "Not available"}
            </p>
          </div>

        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-8 bg-red-600 text-white p-3 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;
