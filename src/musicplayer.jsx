import React, { useState, useEffect, useRef } from "react";
import Orb from "./components/orb";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlay,
  FaPause,
  FaStepForward,
  FaStepBackward,
  FaMusic,
  FaArrowLeft,
} from "react-icons/fa";

export default function MusicPlayer({ goBack, detectedEmotion, selectedLanguage }) {
  const [songs, setSongs] = useState([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const audioRef = useRef(null);

  
  const fetchSongs = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `http://127.0.0.1:8000/api/get-songs-by-emotion-language/?emotion=${detectedEmotion}&language=${selectedLanguage}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch songs");
      }

      const data = await response.json();
      setSongs(data);
      
      
      if (data.length > 0) {
        const randomIndex = Math.floor(Math.random() * data.length);
        setCurrentSongIndex(randomIndex);
        setIsPlaying(true);
        
        
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play().catch(error => {
              console.error("Auto-play failed:", error);
              setIsPlaying(false);
            });
          }
        }, 500);
      } else {
        setError(`No songs found for ${detectedEmotion} mood in ${selectedLanguage}`);
      }
      
    } catch (err) {
      setError("Failed to load songs. Please try again.");
      console.error("Error fetching songs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (detectedEmotion && selectedLanguage) {
      fetchSongs();
    }
  }, [detectedEmotion, selectedLanguage]);

  
  const handlePlayPause = () => {
    if (songs.length === 0) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(error => {
        console.error("Play failed:", error);
        setIsPlaying(false);
      });
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (songs.length === 0) return;
    
    const nextIndex = (currentSongIndex + 1) % songs.length;
    setCurrentSongIndex(nextIndex);
    setIsPlaying(true);
    
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch(error => {
          console.error("Play failed:", error);
          setIsPlaying(false);
        });
      }
    }, 100);
  };

  const handlePrevious = () => {
    if (songs.length === 0) return;
    
    const prevIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    setCurrentSongIndex(prevIndex);
    setIsPlaying(true);
    
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch(error => {
          console.error("Play failed:", error);
          setIsPlaying(false);
        });
      }
    }, 100);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const currentTime = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((currentTime / duration) * 100);
    }
  };

  const handleProgressClick = (e) => {
    if (!audioRef.current) return;
    
    const progressBar = e.currentTarget;
    const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
    const progressBarWidth = progressBar.clientWidth;
    const percentage = (clickPosition / progressBarWidth) * 100;
    
    const newTime = (percentage / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(percentage);
  };

  const handleSongEnd = () => {
    handleNext();
  };

  const handleSongSelect = (index) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
    
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch(error => {
          console.error("Play failed:", error);
          setIsPlaying(false);
        });
      }
    }, 100);
  };

  const currentSong = songs[currentSongIndex];

  if (loading) {
    return (
      <div className="relative w-screen h-screen flex flex-col bg-black text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Orb hoverIntensity={0.2} rotateOnHover={true} hue={0} />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white/60">Loading your personalized playlist...</p>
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
        <span>Back</span>
      </button>

      
      <div className="relative flex-1 z-10 pt-20 pb-8 px-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
        
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Your Personalized Playlist
            </h1>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-lg">
              <div className="bg-purple-500/20 border border-purple-500/50 rounded-full px-4 py-2">
                <span className="text-purple-300">Emotion: </span>
                <span className="text-white font-semibold capitalize">{detectedEmotion}</span>
              </div>
              <div className="bg-blue-500/20 border border-blue-500/50 rounded-full px-4 py-2">
                <span className="text-blue-300">Language: </span>
                <span className="text-white font-semibold capitalize">{selectedLanguage}</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 mb-6 text-center">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 p-8">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">Now Playing</h2>
                
                {currentSong ? (
                  <div className="text-center">
                    
                    <div className="w-48 h-48 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/20 flex items-center justify-center">
                      <FaMusic className="text-6xl text-white/40" />
                    </div>
                    
                    
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {currentSong.song_name}
                    </h3>
                    <p className="text-white/60 mb-6 capitalize">
                      {currentSong.emotion} • {currentSong.language}
                    </p>

                   
                    <div 
                      className="w-full h-2 bg-white/10 rounded-full mb-2 cursor-pointer"
                      onClick={handleProgressClick}
                    >
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-100"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>

                    
                    <div className="flex items-center justify-center gap-6">
                      <button
                        onClick={handlePrevious}
                        disabled={songs.length === 0}
                        className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 disabled:opacity-30"
                      >
                        <FaStepBackward className="text-xl" />
                      </button>
                      
                      <button
                        onClick={handlePlayPause}
                        disabled={songs.length === 0}
                        className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-30 transform hover:scale-105"
                      >
                        {isPlaying ? <FaPause className="text-xl" /> : <FaPlay className="text-xl" />}
                      </button>
                      
                      <button
                        onClick={handleNext}
                        disabled={songs.length === 0}
                        className="p-3 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300 disabled:opacity-30"
                      >
                        <FaStepForward className="text-xl" />
                      </button>
                    </div>

                   
                    <audio
                      ref={audioRef}
                      src={currentSong.file_url}
                      onTimeUpdate={handleTimeUpdate}
                      onEnded={handleSongEnd}
                      onLoadedMetadata={handleTimeUpdate}
                      onError={(e) => {
                        console.error("Audio error:", e);
                        setError("Error playing audio file");
                        setIsPlaying(false);
                      }}
                    />
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FaMusic className="text-6xl text-white/20 mx-auto mb-4" />
                    <p className="text-white/40">No song selected</p>
                  </div>
                )}
              </div>
            </div>

            
            <div className="lg:col-span-1">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 p-6 h-full">
                <h3 className="text-xl font-bold text-white mb-4">Playlist</h3>
                <p className="text-white/60 text-sm mb-4">
                  {songs.length} song{songs.length !== 1 ? 's' : ''} available
                </p>
                
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {songs.length === 0 ? (
                    <p className="text-white/40 text-center py-4">No songs found</p>
                  ) : (
                    songs.map((song, index) => (
                      <motion.div
                        key={song.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        onClick={() => handleSongSelect(index)}
                        className={`p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                          index === currentSongIndex
                            ? 'bg-gradient-to-r from-purple-500/30 to-blue-500/30 border border-purple-500/50'
                            : 'bg-white/5 hover:bg-white/10 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            index === currentSongIndex 
                              ? 'bg-purple-500' 
                              : 'bg-white/10'
                          }`}>
                            {index === currentSongIndex && isPlaying ? (
                              <FaPlay className="text-white text-xs" />
                            ) : (
                              <span className="text-white/70 text-sm">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-medium truncate">{song.song_name}</p>
                            <p className="text-white/40 text-xs truncate capitalize">
                              {song.language} • {song.emotion}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}