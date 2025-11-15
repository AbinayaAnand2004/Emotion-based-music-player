import React, { useState, useRef, useEffect } from "react";
import Orb from "./components/orb";
import Webcam from "react-webcam";

export default function Home({ goToProfile, goToLaunch, goToLanguage }) {
  const [openCamera, setOpenCamera] = useState(false);
  const [username, setUsername] = useState("");
  const [cameraError, setCameraError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [detectedEmotion, setDetectedEmotion] = useState(null);
  const webcamRef = useRef(null);

  
  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  
  const captureAndDetect = () => {
    setIsLoading(true);
    setCameraError("");
    const imageSrc = webcamRef.current.getScreenshot();

    if (!imageSrc) {
      setIsLoading(false);
      setCameraError("Failed to capture image");
      return;
    }

    fetch('http://127.0.0.1:8000/api/detect-emotion/', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        image: imageSrc 
      }),
    })
    .then(response => {
      if (!response.ok) {
        throw new Error(`Backend error: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      if (data.emotion === 'no_face') {
        setCameraError("No face detected");
        setIsLoading(false);
      } 
      else if (data.emotion) {
        setDetectedEmotion(data.emotion);
        setIsLoading(false);
        setOpenCamera(false);
      }
      else {
        throw new Error(data.error || "Detection failed");
      }
    })
    .catch(error => {
      setCameraError(error.message);
      setIsLoading(false);
    });
  };

  
  const handleOpenCamera = () => {
    setOpenCamera(true);
    setDetectedEmotion(null);
    setCameraError("");
  };

 
  const handleCloseCamera = () => {
    setOpenCamera(false);
    setCameraError("");
    setIsLoading(false);
  };

  
  const handleDetectAgain = () => {
    setDetectedEmotion(null);
    setOpenCamera(false);
    setCameraError("");
  };

 
  const handleContinue = () => {
    if (typeof goToLanguage === 'function') {
      goToLanguage(detectedEmotion); 
    }
  };

  
  const handleLogout = () => {
    if (openCamera) {
      handleCloseCamera();
    }
    
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    
    if (typeof goToLaunch === 'function') {
      goToLaunch();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="relative w-screen h-screen flex flex-col bg-black text-white overflow-hidden">
      
      <div className="absolute inset-0 z-0">
        <Orb hoverIntensity={0.2} rotateOnHover={true} hue={0} />
      </div>

     
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 flex items-center justify-between w-3/4 max-w-5xl backdrop-blur-md bg-white/10 px-6 py-3 rounded-2xl border border-white/20 z-20">
        <h1 className="text-xl font-semibold text-white">
          {username ? `Welcome ${username}!` : "Welcome!"}
        </h1>
        
        <nav className="flex gap-8 text-sm">
          <button onClick={goToProfile} className="text-white font-semibold hover:text-white/70 transition">
            Profile
          </button>
          
          <button onClick={handleLogout} className="text-white font-semibold hover:text-white/70 transition">
            Logout
          </button>
        </nav>
      </div>

      
      {!detectedEmotion ? (
        
        <div className="relative flex-1 flex items-center justify-center z-10">
          <div className="text-center max-w-2xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
              Detect Your Emotion & Let Music Flow 🎧
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              Experience emotion-based music recommendations that adapt to your current mood instantly.
            </p>
            <button
              onClick={handleOpenCamera}
              disabled={openCamera}
              className="px-8 py-4 bg-white text-black font-semibold rounded-full shadow-2xl hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {openCamera ? "Camera Active" : "Detect Emotion"}
            </button>
          </div>
        </div>
      ) : (
        
        <div className="relative flex-1 flex items-center justify-center z-10">
          <div className="text-center max-w-2xl mx-auto px-4">
            <p className="text-2xl md:text-3xl text-gray-300 mb-4">
              You seem to be feeling
            </p>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-white animate-pulse">
              {detectedEmotion.toUpperCase()}
            </h1>
            
            <div className="flex gap-4 justify-center flex-wrap">
              <button
                onClick={handleDetectAgain}
                className="px-8 py-3 bg-white/20 text-white font-semibold rounded-full shadow-lg hover:bg-white/30 transition-all duration-300 border border-white/30"
              >
                Detect Again
              </button>
              <button
                onClick={handleContinue}
                className="px-8 py-3 bg-white text-black font-semibold rounded-full shadow-lg hover:bg-gray-200 transition-all duration-300"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

   
      {openCamera && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl mx-4">
          
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                className="w-full h-full object-cover"
                mirrored={true}
              />
              
           
              <button
                onClick={handleCloseCamera}
                disabled={isLoading}
                className="absolute top-4 right-4 bg-red-500/80 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 shadow-lg disabled:opacity-50"
              >
                ×
              </button>
              
             
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
                <button
                  onClick={handleCloseCamera}
                  disabled={isLoading}
                  className="px-6 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-full font-semibold transition-all duration-300 disabled:opacity-50"
                >
                  Close Camera
                </button>
                <button
                  onClick={captureAndDetect}
                  disabled={isLoading}
                  className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      ANALYZING...
                    </>
                  ) : (
                    'Capture & Analyze'
                  )}
                </button>
              </div>
            </div>

          
            {cameraError && (
              <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
                <p className="text-red-300 text-center">{cameraError}</p>
              </div>
            )}

          
            <div className="mt-4 text-center text-white/70">
              <p className="text-lg mb-2">Position your face clearly in the frame</p>
              <p className="text-sm">Ensure good lighting and face the camera directly</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}