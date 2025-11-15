import React, { useState } from "react";
import Prism from "./components/prism";
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash } from "react-icons/fa";

export default function SignupPage({ goToLogin, goToHome }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setIsSubmitting(true);

    
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError("❌ Please fill in all fields");
      setIsSubmitting(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("❌ Passwords do not match");
      setIsSubmitting(false);
      return;
    }

    if (formData.password.length < 6) {
      setError("❌ Password must be at least 6 characters long");
      setIsSubmitting(false);
      return;
    }

    try {
      console.log("Sending signup request...");
      
      const response = await fetch("http://127.0.0.1:8000/api/signup/", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();
      console.log("Signup response:", data);

      if (response.ok) {
        setMessage("✅ Registered successfully! ");
        setFormData({ username: "", email: "", password: "", confirmPassword: "" });

        
        setTimeout(() => {
          if (typeof goToLogin === 'function') {
            goToLogin();
          }
        }, 2000);
      } else {
        
        if (data.error) {
          setError(`❌ ${data.error}`);
        } else if (data.username) {
          setError(`❌ Username: ${Array.isArray(data.username) ? data.username[0] : data.username}`);
        } else if (data.email) {
          setError(`❌ Email: ${Array.isArray(data.email) ? data.email[0] : data.email}`);
        } else if (data.password) {
          setError(`❌ Password: ${Array.isArray(data.password) ? data.password[0] : data.password}`);
        } else {
          setError("❌ Registration failed. Please try again.");
        }
      }
    } catch (err) {
      console.error("Signup fetch error:", err);
      if (err.name === 'TypeError' && err.message.includes('Failed to fetch')) {
        setError("❌ Cannot connect to server. Make sure Django is running on port 8000.");
      } else {
        setError("❌ Network error. Please check your connection and try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <form
          onSubmit={handleSubmit}
          className="w-96 p-8 rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl border border-white/20 transform hover:scale-105 transition-transform duration-300"
        >
          <h2 className="text-2xl font-bold text-white text-center mb-6">Signup</h2>

          {message && (
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-3 text-green-400 text-center mb-4">
              {message}
            </div>
          )}
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-red-400 text-center mb-4">
              {error}
            </div>
          )}

          
          <div className="mb-4">
            <label className="block text-white mb-1">Username</label>
            <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
              <FaUser className="text-white/60 mr-2" />
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full bg-transparent outline-none text-white placeholder-white/40"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          
          <div className="mb-4">
            <label className="block text-white mb-1">Email</label>
            <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
              <FaEnvelope className="text-white/60 mr-2" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full bg-transparent outline-none text-white placeholder-white/40"
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          
          <div className="mb-4">
            <label className="block text-white mb-1">Password</label>
            <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
              <FaLock className="text-white/60 mr-2" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password (min. 6 characters)"
                className="w-full bg-transparent outline-none text-white placeholder-white/40"
                required
                disabled={isSubmitting}
                minLength="6"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-white/60 hover:text-white transition-colors duration-200 bg-transparent p-0 ml-2"
                disabled={isSubmitting}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

         
          <div className="mb-6">
            <label className="block text-white mb-1">Confirm Password</label>
            <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
              <FaLock className="text-white/60 mr-2" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="w-full bg-transparent outline-none text-white placeholder-white/40"
                required
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="text-white/60 hover:text-white transition-colors duration-200 bg-transparent p-0 ml-2"
                disabled={isSubmitting}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Submit"
            )}
          </button>

          <p className="text-center text-white/70 mt-6">
            Already have an account?{" "}
            <button
              onClick={goToLogin}
              type="button"
              disabled={isSubmitting}
              className="text-white font-semibold hover:underline bg-transparent border-none disabled:opacity-50"
            >
              Login
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}