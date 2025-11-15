import React, { useState } from "react";
import Orb from "./components/orb";

export default function Launch({ goToLogin, goToAdminLogin }) { 
  const [activePage, setActivePage] = useState("home");

  return (
    <div className="relative w-screen h-screen flex flex-col items-center justify-center bg-black text-white overflow-hidden">
    
      <div className="absolute inset-0 z-0">
        <Orb hoverIntensity={0.2} rotateOnHover={true} hue={0} />
      </div>

      
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex gap-6 z-10">
        <button
          onClick={() => setActivePage("home")}
          className={`px-6 py-2 rounded-full font-semibold text-white border border-white/30 transition-all duration-300
            ${activePage === "home" ? "bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.8)] border-white" : "hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)]"}`}
        >
          Home
        </button>

        <button
          onClick={() => setActivePage("about")}
          className={`px-6 py-2 rounded-full font-semibold text-white border border-white/30 transition-all duration-300
            ${activePage === "about" ? "bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.8)] border-white" : "hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)]"}`}
        >
          About
        </button>
      </div>

      
      <div className="absolute top-6 right-6 z-10">
        <button
          onClick={goToAdminLogin} 
          className="flex items-center gap-2 px-6 py-2 rounded-full font-semibold text-white border border-white/30 transition-all duration-300 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.6)]"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          Admin
        </button>
      </div>

      
      <div className="relative z-10 text-center max-w-2xl">
        {activePage === "home" ? (
          <>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Emotion-Based Music Player
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Let your emotions choose the perfect playlist 🎧
            </p>
            <div className="flex gap-4 justify-center">
              <button
                onClick={goToLogin} 
                className="px-6 py-2 bg-white text-black font-semibold rounded-full shadow-lg hover:bg-gray-200 transition"
              >
                Get Started
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-6">About EBMP</h1>
            <p className="text-gray-300 leading-relaxed">
              EBMP (Emotion-Based Music Player) uses facial emotion detection
              to recommend playlists that match your mood. <br />
              Enjoy seamless transitions and music tailored to how you feel — happy, sad, relaxed, or energetic. Your emotions define the rhythm.
            </p>
          </>
        )}
      </div>
    </div>
  );
}