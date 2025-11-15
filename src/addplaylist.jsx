import React, { useState } from "react";
import Orb from "./components/orb";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaMusic,
  FaLanguage,
  FaSmile,
  FaUpload,
  FaChevronDown,
} from "react-icons/fa";

export default function AddPlaylist({ goBack }) {
  const [formData, setFormData] = useState({
    songName: "",
    language: "",
    emotion: "",
    songFile: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "songFile") {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

   
    if (!formData.songName || !formData.language || !formData.emotion || !formData.songFile) {
      alert("Please fill in all fields and upload a song file.");
      setIsSubmitting(false);
      return;
    }

   
    const data = new FormData();
    data.append("songName", formData.songName);
    data.append("language", formData.language);
    data.append("emotion", formData.emotion);
    data.append("songFile", formData.songFile);

    try {
      console.log("Sending request to backend...");
      
      const response = await fetch("http://127.0.0.1:8000/api/add-song/", {
        method: "POST",
        body: data,
        
      });

      const responseData = await response.json();
      console.log("Response:", responseData);

      if (response.ok) {
        alert("🎵 Song uploaded successfully!");
        
        setFormData({
          songName: "",
          language: "",
          emotion: "",
          songFile: null,
        });
       
        document.getElementById('mp3_file').value = '';
      } else {
        alert(`❌ Error uploading song: ${responseData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("⚠️ Network error: Could not connect to server. Make sure Django server is running.");
    }

    setIsSubmitting(false);
  };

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

     
      <div className="relative flex-1 flex items-center justify-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl mx-4"
        >
          <div className="backdrop-blur-md bg-white/10 rounded-2xl border border-white/20 shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
            <h2 className="text-3xl font-bold text-white text-center mb-8">
              Add Song Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
             
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white text-lg font-semibold">
                  <FaMusic className="text-white-400" />
                  Song Name
                </label>
                <input
                  type="text"
                  name="songName"
                  value={formData.songName}
                  onChange={handleChange}
                  placeholder="Enter song name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-green-400/50 text-lg font-medium transition-all duration-300"
                  required
                />
              </div>

              
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white text-lg font-semibold">
                  <FaLanguage className="text-white-400" />
                  Language
                </label>
                <div className="relative">
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl text-white text-lg font-medium focus:outline-none focus:border-blue-400/50 appearance-none transition-all duration-300"
                    required
                  >
                    <option value="" disabled className="bg-black text-white">
                      Select Language
                    </option>
                    <option value="english" className="bg-black text-white hover:bg-gray-800">
                      English
                    </option>
                    <option value="hindi" className="bg-black text-white hover:bg-gray-800">
                      Hindi
                    </option>
                    <option value="malayalam" className="bg-black text-white hover:bg-gray-800">
                      Malayalam
                    </option>
                    <option value="tamil" className="bg-black text-white hover:bg-gray-800">
                      Tamil
                    </option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                    <FaChevronDown className="text-white" />
                  </div>
                </div>
              </div>

             
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white text-lg font-semibold">
                  <FaSmile className="text-white-400" />
                  Emotion
                </label>
                <div className="relative">
                  <select
                    name="emotion"
                    value={formData.emotion}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-black border border-white/20 rounded-xl text-white text-lg font-medium focus:outline-none focus:border-purple-400/50 appearance-none transition-all duration-300"
                    required
                  >
                    <option value="" disabled className="bg-black text-white">
                      Select Emotion
                    </option>
                    <option value="happy" className="bg-black text-white hover:bg-gray-800">
                      Happy
                    </option>
                    <option value="sad" className="bg-black text-white hover:bg-gray-800">
                      Sad
                    </option>
                    <option value="neutral" className="bg-black text-white hover:bg-gray-800">
                      Neutral
                    </option>
                    <option value="surprise" className="bg-black text-white hover:bg-gray-800">
                      Surprise
                    </option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                    <FaChevronDown className="text-white" />
                  </div>
                </div>
              </div>

              
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white text-lg font-semibold">
                  <FaUpload className="text-white-400" />
                  Upload Song (MP3)
                </label>
                <input
                  id="mp3_file"
                  type="file"
                  name="songFile"
                  onChange={handleChange}
                  accept=".mp3,audio/*"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white file:text-black hover:file:bg-gray-200 transition-all duration-300 focus:outline-none focus:border-yellow-400/50"
                  required
                />
                {formData.songFile && (
                  <p className="text-green-400 text-sm mt-2">
                    Selected: {formData.songFile.name}
                  </p>
                )}
              </div>

              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-purple-700 hover:via-pink-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-2xl relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 group-hover:from-purple-700 group-hover:via-pink-600 group-hover:to-blue-700 transition-all duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Adding Song...</span>
                    </>
                  ) : (
                    <>
                      <FaMusic className="text-lg" />
                      <span>Add to Playlist</span>
                    </>
                  )}
                </div>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}