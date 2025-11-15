import React, { useState } from "react";
import Orb from "./components/orb";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

export default function AdminHome({ goToLaunch, goToAddPlaylist, goToManagePlaylist, goToManageUsers }) { // ✅ Add goToManageUsers prop
  
  const handleLogout = () => {
    
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("adminUsername");
    
   
    if (typeof goToLaunch === 'function') {
      goToLaunch();
    } else {
      window.location.reload();
    }
  };

  
  const handleAddPlaylist = () => {
    console.log("Add Playlist clicked");
    
    if (typeof goToAddPlaylist === 'function') {
      goToAddPlaylist();
    } else {
      console.error("goToAddPlaylist is not a function!");
    }
  };

  const handleManagePlaylist = () => {
    console.log("Manage Playlist clicked");
    
    if (typeof goToManagePlaylist === 'function') {
      goToManagePlaylist();
    } else {
      console.error("goToManagePlaylist is not a function!");
    }
  };

  const handleManageUsers = () => {
    console.log("Manage Users clicked");
    
    if (typeof goToManageUsers === 'function') {
      goToManageUsers();
    } else {
      console.error("goToManageUsers is not a function!");
    }
  };

  return (
    <div className="relative w-screen h-screen flex flex-col bg-black text-white overflow-hidden">
    
      <div className="absolute inset-0 z-0">
        <Orb hoverIntensity={0.2} rotateOnHover={true} hue={0} />
      </div>

  
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex items-center justify-between w-3/4 max-w-5xl backdrop-blur-md bg-white/10 px-6 py-3 rounded-2xl border border-white/20 z-20">
        <h1 className="text-xl font-semibold text-white">
          Welcome Admin!
        </h1>
        
        <nav className="flex gap-8 text-sm">
          <button
            onClick={handleLogout}
            className="text-white font-semibold hover:text-white/70 transition"
          >
            Logout
          </button>
        </nav>
      </div>

     
      <div className="relative flex-1 flex items-center justify-center z-10">
        <div className="text-center max-w-4xl mx-auto px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white"
          >
            Admin Dashboard
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed"
          >
            Manage your music platform with powerful admin tools
          </motion.p>

          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              transitionSpeed={400}
              glareEnable={true}
              glareMaxOpacity={0.2}
              glareColor="#ffffff"
              glarePosition="all"
              glareBorderRadius="1.5rem"
              className="cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddPlaylist}
                className="relative w-full h-48 flex flex-col items-center justify-center rounded-2xl backdrop-blur-md border-2 border-green-400/50 bg-gradient-to-br from-green-500/20 to-emerald-400/10 shadow-2xl transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent rounded-2xl"></div>
                <div className="relative z-10 text-green-400 group-hover:text-green-300 transition-colors duration-300 mb-4">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-green-200 transition-colors duration-300">
                  Add Playlist
                </h3>
                <p className="text-green-300/70 text-sm mt-2 group-hover:text-green-200/90 transition-colors duration-300">
                  Create new music playlists
                </p>
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-green-400/30 transition-all duration-300"></div>
              </motion.div>
            </Tilt>

            
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              transitionSpeed={400}
              glareEnable={true}
              glareMaxOpacity={0.2}
              glareColor="#ffffff"
              glarePosition="all"
              glareBorderRadius="1.5rem"
              className="cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleManagePlaylist}
                className="relative w-full h-48 flex flex-col items-center justify-center rounded-2xl backdrop-blur-md border-2 border-blue-400/50 bg-gradient-to-br from-blue-500/20 to-cyan-400/10 shadow-2xl transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-2xl"></div>
                <div className="relative z-10 text-blue-400 group-hover:text-blue-300 transition-colors duration-300 mb-4">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-200 transition-colors duration-300">
                  Manage Playlist
                </h3>
                <p className="text-blue-300/70 text-sm mt-2 group-hover:text-blue-200/90 transition-colors duration-300">
                  Edit playlists
                </p>
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-400/30 transition-all duration-300"></div>
              </motion.div>
            </Tilt>

            
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              transitionSpeed={400}
              glareEnable={true}
              glareMaxOpacity={0.2}
              glareColor="#ffffff"
              glarePosition="all"
              glareBorderRadius="1.5rem"
              className="cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleManageUsers}
                className="relative w-full h-48 flex flex-col items-center justify-center rounded-2xl backdrop-blur-md border-2 border-purple-400/50 bg-gradient-to-br from-purple-500/20 to-pink-400/10 shadow-2xl transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl"></div>
                <div className="relative z-10 text-purple-400 group-hover:text-purple-300 transition-colors duration-300 mb-4">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-purple-200 transition-colors duration-300">
                  Manage Users
                </h3>
                <p className="text-purple-300/70 text-sm mt-2 group-hover:text-purple-200/90 transition-colors duration-300">
                  View and manage all users
                </p>
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-purple-400/30 transition-all duration-300"></div>
              </motion.div>
            </Tilt>
          </div>
        </div>
      </div>
    </div>
  );
}