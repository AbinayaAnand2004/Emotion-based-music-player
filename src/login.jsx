import React, { useState } from "react";
import Prism from "./components/prism";
import { FaLock, FaEye, FaEyeSlash, FaUser, FaArrowLeft } from "react-icons/fa";

export default function LoginPage({ goToSignup, goToHome, goToLaunch }) {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleBackToLaunch = () => {
    if (typeof goToLaunch === 'function') {
      goToLaunch();
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username.trim(),
          password: formData.password.trim(),
        }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (res.ok && data.token) {
        
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.username);
        localStorage.setItem("email", data.email || "");

        console.log("Login successful, navigating to home...");
        
        if (typeof goToHome === 'function') {
          goToHome();
        } else {
          console.error("goToHome is not a function!");
          setError("Navigation error - please refresh the page");
        }
      } else {
        setError(data.error || data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login fetch error:", err);
      setError("⚠ Error connecting to server");
    }
  };

 
  React.useEffect(() => {
    console.log("LoginPage mounted - goToHome:", goToHome);
    console.log("goToSignup:", goToSignup);
    console.log("goToLaunch:", goToLaunch);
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
          <h2 className="text-2xl font-bold text-white text-center mb-6">Login</h2>

          {error && <p className="text-red-400 text-center mb-4">{error}</p>}

          <form onSubmit={handleSubmit}>
          
            <div className="mb-4">
              <label className="block text-white mb-1">Username</label>
              <div className="flex items-center border-b border-white/30 pb-2 transition-all duration-300 focus-within:border-white/60">
                <FaUser className="text-white/60 mr-2" />
                <input
                  type="text"
                  name="username"
                  placeholder="Enter username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent outline-none text-white placeholder-white/40"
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
                  placeholder="Enter password"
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
              className="w-full py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
            >
              Submit
            </button>
          </form>

          <p className="text-center text-white/70 mt-6">
            Don't have an account?{" "}
            <button
              onClick={goToSignup}
              className="text-white font-semibold hover:underline bg-transparent border-none"
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}