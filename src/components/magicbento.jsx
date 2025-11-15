import { useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

export default function LanguagePage({ onRegistrationComplete }) {
  const [selectedLanguage, setSelectedLanguage] = useState(""); 

  const languages = ["English", "Hindi", "Malayalam", "Tamil"];

  
  const selectLanguage = (lang) => {
    setSelectedLanguage(lang);
  };

  
  const handleSubmit = () => {
    if (!selectedLanguage) {
      alert("Please select a language to continue.");
      return;
    }

    
    localStorage.setItem("selectedLanguage", selectedLanguage);
    alert("Language selected successfully!");

   
    if (onRegistrationComplete) {
      onRegistrationComplete();
    }
  };

  return (
    <div className="relative w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden text-white">
      
      <h1 className="text-4xl font-bold mb-10 tracking-wide text-white">
        Select Your Language
      </h1>

     
      <div className="grid grid-cols-2 gap-8 z-10">
        {languages.map((lang, index) => (
          <Tilt
            key={index}
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={800}
            transitionSpeed={400}
            glareEnable={false}
            className="cursor-pointer"
          >
            <motion.div
              whileHover={{ scale: 1.08 }}
              onClick={() => selectLanguage(lang)}
              className={`relative w-44 h-44 flex items-center justify-center rounded-2xl backdrop-blur-md border text-xl font-semibold shadow-lg transition-all duration-300 
                ${
                  selectedLanguage === lang
                    ? "bg-green-600/70 border-green-300 shadow-green-400 text-white scale-105"
                    : "bg-white/10 border-white/20 text-gray-300 hover:bg-white/20"
                }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl"></div>
              {lang}
            </motion.div>
          </Tilt>
        ))}
      </div>

      

      
      <button
        onClick={handleSubmit}
        disabled={!selectedLanguage}
        className="mt-10 px-10 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition z-10 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue with {selectedLanguage || "Language"}
      </button>

     
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-green-500/30 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-500/20 blur-[150px] rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}