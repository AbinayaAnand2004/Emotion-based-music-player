import { useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { FaArrowLeft } from "react-icons/fa";

export default function LanguagePage({ goToHome, goToMusicPlayer, detectedEmotion }) {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const languages = ["English", "Hindi", "Malayalam", "Tamil"];

  
  const handleSelect = (lang) => {
    setSelectedLanguage(lang);
  };

 
  const handleSubmit = () => {
    if (!selectedLanguage) {
      alert("Please select a language to continue.");
      return;
    }

    
    const languageCode = selectedLanguage.toLowerCase();
    
    console.log(`Selected: ${detectedEmotion} emotion, ${languageCode} language`);
    
    
    if (typeof goToMusicPlayer === 'function') {
      goToMusicPlayer(detectedEmotion, languageCode);
    }
  };

  return (
    <div className="relative w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-hidden text-white">
      
  
      <button
        onClick={goToHome}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300"
      >
        <FaArrowLeft className="text-sm" />
        <span>Back to Home</span>
      </button>

 
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-6 tracking-wide text-white text-center"
      >
        Select Your Language
      </motion.h1>


      {detectedEmotion && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 px-6 py-3 bg-purple-500/20 border border-purple-500/50 rounded-full"
        >
          <p className="text-white text-lg">
            Detected Emotion: <span className="font-semibold capitalize text-purple-300">{detectedEmotion}</span>
          </p>
        </motion.div>
      )}

   
      <div className="grid grid-cols-2 gap-8 z-10 mb-12">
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.08 }}
              onClick={() => handleSelect(lang)}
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

 
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        onClick={handleSubmit}
        className="px-10 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition z-10 transform hover:scale-105"
      >
        Start Listening
      </motion.button>


      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-green-500/30 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-500/20 blur-[150px] rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}