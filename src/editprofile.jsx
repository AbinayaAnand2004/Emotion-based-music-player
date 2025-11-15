
import React, { useState } from "react";
import { FaUser, FaEnvelope, FaArrowLeft, FaSave } from "react-icons/fa";

const DEFAULT_INNER_GRADIENT = 'linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)';

export default function EditProfile({ userData, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    username: userData.username || "",
    email: userData.email || ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      console.log("Sending update request with data:", formData); 
      
      const res = await fetch("http://127.0.0.1:8000/api/update-profile/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Token ${token}`,
        },
        body: JSON.stringify(formData),
      });

      console.log("Update response status:", res.status); 
      
      const data = await res.json();
      console.log("Update response data:", data); 

      if (res.ok) {
       
        localStorage.setItem("username", data.username);
        localStorage.setItem("email", data.email);
        
        
        onSave(data);
      } else {
        
        console.error("Backend errors:", data); 
        
        if (data.username) {
          setError(`Username: ${Array.isArray(data.username) ? data.username[0] : data.username}`);
        } else if (data.email) {
          setError(`Email: ${Array.isArray(data.email) ? data.email[0] : data.email}`);
        } else if (data.error) {
          setError(`Error: ${data.error}`);
        } else {
          setError("Failed to update profile. Please try again.");
        }
      }
    } catch (err) {
      console.error("Update profile error:", err);
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div 
        className="relative w-[300px] max-w-full rounded-2xl overflow-hidden shadow-2xl p-6 flex flex-col items-center justify-center bg-gray-800"
        style={{ backgroundImage: DEFAULT_INNER_GRADIENT }}
      >
       
        <button
          onClick={onCancel}
          className="self-start mb-4 flex items-center gap-2 text-white/80 hover:text-white font-semibold"
        >
          <FaArrowLeft /> Back
        </button>

        
        <FaUser className="text-white text-6xl mb-4" />

       
        <h1 className="text-2xl font-bold text-white mb-6">Edit Profile</h1>

        {error && (
          <div className="w-full bg-red-500/20 border border-red-500 text-red-200 px-4 py-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="w-full space-y-4">
         
          <div className="w-full">
            <label className="block text-white/80 text-sm mb-2 font-medium">Username</label>
            <div className="flex items-center border border-white/30 rounded-lg px-3 py-2 bg-white/10">
              <FaUser className="text-white/60 mr-2" />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white placeholder-white/50"
                placeholder="Enter username"
              />
            </div>
          </div>

          
          <div className="w-full">
            <label className="block text-white/80 text-sm mb-2 font-medium">Email</label>
            <div className="flex items-center border border-white/30 rounded-lg px-3 py-2 bg-white/10">
              <FaEnvelope className="text-white/60 mr-2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent outline-none text-white placeholder-white/50"
                placeholder="Enter email"
              />
            </div>
          </div>

          
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              "Saving..."
            ) : (
              <>
                <FaSave /> Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}