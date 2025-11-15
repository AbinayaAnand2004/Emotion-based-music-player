import React, { useState, useEffect } from "react";
import Orb from "./components/orb";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaMusic,
  FaTrash,
  FaChevronDown,
  FaChevronUp,
  FaLanguage,
  FaSmile,
} from "react-icons/fa";

export default function ManagePlaylist({ goBack }) {
  const [songsData, setSongsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedLanguages, setExpandedLanguages] = useState({});
  const [expandedEmotions, setExpandedEmotions] = useState({});
  const [deletingId, setDeletingId] = useState(null);

 
  const fetchSongs = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:8000/api/get-all-songs/");
      
      if (!response.ok) {
        throw new Error("Failed to fetch songs");
      }
      
      const data = await response.json();
      setSongsData(data);
      
     
      const languages = Object.keys(data);
      if (languages.length > 0) {
        setExpandedLanguages({ [languages[0]]: true });
      }
      
    } catch (err) {
      setError("Failed to load playlists. Please try again.");
      console.error("Error fetching songs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

 
  const toggleLanguage = (language) => {
    setExpandedLanguages(prev => ({
      ...prev,
      [language]: !prev[language]
    }));
  };

  
  const toggleEmotion = (language, emotion) => {
    const key = `${language}-${emotion}`;
    setExpandedEmotions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

 
  const handleDeleteSong = async (songId, songName) => {
    if (!window.confirm(`Are you sure you want to delete "${songName}"?`)) {
      return;
    }

    try {
      setDeletingId(songId);
      const response = await fetch(`http://127.0.0.1:8000/api/delete-song/${songId}/`, {
        method: "DELETE",
      });

      if (response.ok) {
        
        await fetchSongs();
        alert("Song deleted successfully!");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete song");
      }
    } catch (err) {
      alert(`Error deleting song: ${err.message}`);
    } finally {
      setDeletingId(null);
    }
  };

  
  const handleDeleteEmotion = (language, emotion) => {
    const songsInEmotion = songsData[language]?.[emotion] || [];
    if (songsInEmotion.length === 0) return;

    if (!window.confirm(`Are you sure you want to delete all ${emotion} songs in ${language}? This will delete ${songsInEmotion.length} song(s).`)) {
      return;
    }

    
    songsInEmotion.forEach(song => {
      handleDeleteSong(song.id, song.song_name);
    });
  };

  
  const handleDeleteLanguage = (language) => {
    const emotionCount = Object.keys(songsData[language] || {}).length;
    const totalSongs = Object.values(songsData[language] || {}).reduce((total, songs) => total + songs.length, 0);

    if (totalSongs === 0) return;

    if (!window.confirm(`Are you sure you want to delete all ${language} songs? This will delete ${emotionCount} emotion categories and ${totalSongs} song(s).`)) {
      return;
    }

    
    Object.keys(songsData[language] || {}).forEach(emotion => {
      songsData[language][emotion].forEach(song => {
        handleDeleteSong(song.id, song.song_name);
      });
    });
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
              Manage Playlists
            </h1>
            <p className="text-white/60 text-lg">
              Organize and manage your music collection by language and emotion
            </p>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 text-center">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          
          <div className="space-y-6">
            {Object.keys(songsData).length === 0 ? (
              <div className="text-center py-12">
                <FaMusic className="text-6xl text-white/20 mx-auto mb-4" />
                <h3 className="text-2xl text-white/40 font-semibold">No songs found</h3>
                <p className="text-white/30 mt-2">Add some songs to get started!</p>
              </div>
            ) : (
              Object.entries(songsData).map(([language, emotions]) => (
                <motion.div
                  key={language}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden"
                >
                  
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <FaLanguage className="text-2xl text-white-400" />
                        <div>
                          <h2 className="text-2xl font-bold text-white capitalize">
                            {language}
                          </h2>
                          <p className="text-white/60 text-sm">
                            {Object.keys(emotions).length} emotion categories
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleLanguage(language)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        >
                          {expandedLanguages[language] ? (
                            <FaChevronUp className="text-white/60" />
                          ) : (
                            <FaChevronDown className="text-white/60" />
                          )}
                        </button>
                        <button
                          onClick={() => handleDeleteLanguage(language)}
                          className="px-4 py-2 bg-red-500/20 text-red-300 border border-red-500/50 rounded-lg hover:bg-red-500/30 transition-all duration-300 flex items-center gap-2"
                        >
                          <FaTrash className="text-sm" />
                          Delete All
                        </button>
                      </div>
                    </div>
                  </div>

                  
                  <AnimatePresence>
                    {expandedLanguages[language] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-6 space-y-4"
                      >
                        {Object.entries(emotions).map(([emotion, songs]) => (
                          <div
                            key={emotion}
                            className="bg-white/5 rounded-xl border border-white/10 overflow-hidden"
                          >
                            
                            <div className="p-4 border-b border-white/10">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <FaSmile className="text-lg text-white-400" />
                                  <h3 className="text-xl font-semibold text-white capitalize">
                                    {emotion}
                                  </h3>
                                  <span className="px-2 py-1 bg-white/10 rounded-full text-sm">
                                    {songs.length} song{songs.length !== 1 ? 's' : ''}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <button
                                    onClick={() => toggleEmotion(language, emotion)}
                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                  >
                                    {expandedEmotions[`${language}-${emotion}`] ? (
                                      <FaChevronUp className="text-white/60" />
                                    ) : (
                                      <FaChevronDown className="text-white/60" />
                                    )}
                                  </button>
                                  <button
                                    onClick={() => handleDeleteEmotion(language, emotion)}
                                    className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/50 rounded-lg hover:bg-red-500/30 transition-all duration-300 flex items-center gap-2 text-sm"
                                  >
                                    <FaTrash className="text-xs" />
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>

                           
                            <AnimatePresence>
                              {expandedEmotions[`${language}-${emotion}`] && (
                                <motion.div
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  className="p-4 space-y-3"
                                >
                                  {songs.map((song) => (
                                    <motion.div
                                      key={song.id}
                                      initial={{ opacity: 0, x: -20 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group"
                                    >
                                      <div className="flex items-center gap-3">
                                        <FaMusic className="text-green-400" />
                                        <div>
                                          <h4 className="text-white font-medium">
                                            {song.song_name}
                                          </h4>
                                          <p className="text-white/40 text-sm">
                                            Added {new Date(song.created_at).toLocaleDateString()}
                                          </p>
                                        </div>
                                      </div>
                                      <button
                                        onClick={() => handleDeleteSong(song.id, song.song_name)}
                                        disabled={deletingId === song.id}
                                        className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-50"
                                      >
                                        {deletingId === song.id ? (
                                          <div className="w-4 h-4 border-2 border-red-400 border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                          <FaTrash />
                                        )}
                                      </button>
                                    </motion.div>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}