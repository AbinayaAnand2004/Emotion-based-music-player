import React, { useState, useEffect } from "react";
import Prism from "./components/prism";
import { FaLock, FaEye, FaEyeSlash, FaUserShield, FaArrowLeft } from "react-icons/fa";

export default function AdminLoginPage({ goToAdminHome, goToUserLogin, goToLaunch }) {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    const mockAdminCredentials = [
      { username: "admin", password: "admin123" },
    ];

    const validAdmin = mockAdminCredentials.find(
      cred => cred.username === formData.username && cred.password === formData.password
    );

    if (validAdmin) {
      localStorage.setItem("isAdmin", "true");
      localStorage.setItem("adminUsername", formData.username);
      localStorage.setItem("adminLoginTime", new Date().toISOString());

      if (typeof goToAdminHome === 'function') {
        goToAdminHome();
      } else {
        console.error("goToAdminHome is not a function!");
        setError("Navigation error - please refresh the page");
      }
    } else {
      setError("Invalid admin credentials. Please try again.");
    }
  };


  const handleBackToLaunch = () => {
    if (typeof goToLaunch === 'function') {
      goToLaunch();
    } else if (typeof goToUserLogin === 'function') {
      goToUserLogin();
    }
  };

  useEffect(() => {
    return () => setError("");
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      
      <Prism
        animationType="rotate"
        timeScale={0.5}
        height={3.5}
        baseWidth={5.5}
        scale={3.6}
        hueShift={120}
        colorFrequency={0}
        noise={0.1}
        glow={0.7}
        bloom={0.8}
        baseColor="#10df25ff"
      />

     
      <button
        onClick={handleBackToLaunch}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
      >
        <FaArrowLeft className="text-sm" />
        <span>Back</span>
      </button>

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="w-96 p-8 rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-white/20 rounded-full">
                <FaUserShield className="text-2xl text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Admin Login</h2>
            <p className="text-white/70 text-sm">
              Secure access for administrators
            </p>
          </div>

          
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg">
              <p className="text-red-300 text-center text-sm">{error}</p>
            </div>
          )}

          
          <form onSubmit={handleSubmit}>
            
            <div className="mb-4">
              <label className="block text-white mb-1">Admin Username</label>
              <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
                <FaUserShield className="text-white/60 mr-2" />
                <input
                  type="text"
                  name="username"
                  placeholder="Enter admin username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent outline-none text-white placeholder-white/40"
                />
              </div>
            </div>

            
            <div className="mb-6">
              <label className="block text-white mb-1">Password</label>
              <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
                <FaLock className="text-white/60 mr-2" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter admin password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent outline-none text-white placeholder-white/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-white/60 hover:text-white transition-colors duration-200 bg-transparent p-0 ml-2"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            
            <button
              type="submit"
              className="w-full py-2 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <FaUserShield />
              <span>Admin Login</span>
            </button>
          </form>

         
          <div className="mt-6 space-y-4">
            <p className="text-center text-white/70 text-sm">
              Need user access?{" "}
              <button
                onClick={goToUserLogin}
                className="text-white font-semibold hover:underline bg-transparent border-none"
              >
                User Login
              </button>
            </p>
            
            <div className="border-t border-white/20 pt-4">
              <p className="text-center text-white/50 text-xs">
                For security reasons, please log out after your admin session.
              </p>
            </div>
          </div>
        </div>
      </div>

    
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 px-3 py-1 bg-green-500/20 backdrop-blur-sm rounded-full border border-green-500/30">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-xs font-medium">Secure Admin Portal</span>
        </div>
      </div>
    </div>
  );
}
