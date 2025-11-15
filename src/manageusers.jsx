import React, { useState, useEffect } from "react";
import Orb from "./components/orb";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaUser,
  FaTrash,
  FaEnvelope,
  FaCalendar,
} from "react-icons/fa";

export default function ManageUsers({ goBack }) {
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:8000/api/get-all-users/");
      
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
      
      const data = await response.json();
      setUsersData(data);
      
    } catch (err) {
      setError("Failed to load users. Please try again.");
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

 
  const handleDeleteUser = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setDeletingId(userId);
      const response = await fetch(`http://127.0.0.1:8000/api/delete-user/${userId}/`, {
        method: "DELETE",
      });

      if (response.ok) {
       
        await fetchUsers();
        alert("User deleted successfully!");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete user");
      }
    } catch (err) {
      alert(`Error deleting user: ${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };


  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="relative w-screen h-screen flex flex-col bg-black text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Orb hoverIntensity={0.2} rotateOnHover={true} hue={0} />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen flex flex-col bg-black text-white overflow-hidden">
      
      <div className="absolute inset-0 z-0">
        <Orb hoverIntensity={0.2} rotateOnHover={true} hue={0} />
      </div>

      
      <button
        onClick={goBack}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
      >
        <FaArrowLeft className="text-sm" />
        <span>Back to Dashboard</span>
      </button>

      
      <div className="relative flex-1 z-10 pt-20 pb-8 px-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
         
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Manage Users
            </h1>
            <p className="text-white/60 text-lg">
              View and manage all registered users
            </p>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 text-center">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          

          
          <div className="space-y-6">
            {usersData.length === 0 ? (
              <div className="text-center py-12">
                <FaUser className="text-6xl text-white/20 mx-auto mb-4" />
                <h3 className="text-2xl text-white/40 font-semibold">No users found</h3>
                <p className="text-white/30 mt-2">No users have registered yet.</p>
              </div>
            ) : (
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
                
                <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/10 bg-white/5">
                  <div className="col-span-5 font-semibold text-white">User Info</div>
                  <div className="col-span-3 font-semibold text-white">Email</div>
                  <div className="col-span-2 font-semibold text-white">Joined Date</div>
                  <div className="col-span-2 font-semibold text-white text-center">Actions</div>
                </div>

                
                <div className="divide-y divide-white/10">
                  {usersData.map((user) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-12 gap-4 p-6 hover:bg-white/5 transition-all duration-300 group"
                    >
                     
                      <div className="col-span-5 flex items-center gap-3">
                        <div className="p-2 rounded-full bg-blue-500/20 text-blue-400">
                          <FaUser />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">{user.username}</h3>
                        </div>
                      </div>

                      
                      <div className="col-span-3 flex items-center gap-2">
                        <FaEnvelope className="text-blue-400" />
                        <span className="text-white/80">{user.email}</span>
                      </div>

                      
                      <div className="col-span-2 flex items-center gap-2">
                        <FaCalendar className="text-purple-400" />
                        <span className="text-white/70 text-sm">
                          {formatDate(user.date_joined)}
                        </span>
                      </div>

                      
                      <div className="col-span-2 flex items-center justify-center">
                        <button
                          onClick={() => handleDeleteUser(user.id, user.username)}
                          disabled={deletingId === user.id}
                          className="px-4 py-2 bg-red-500/20 text-red-300 border border-red-500/50 rounded-lg hover:bg-red-500/30 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {deletingId === user.id ? (
                            <div className="w-4 h-4 border-2 border-red-300 border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <FaTrash className="text-sm" />
                          )}
                          Delete
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          
          {usersData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 text-center"
            >
              <div className="inline-block bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 p-6">
                <div className="text-2xl font-bold text-purple-400 mb-2">
                  {usersData.length}
                </div>
                <div className="text-white/70">Total Registered Users</div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}