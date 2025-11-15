import { useState } from "react";
import Launch from "./launch.jsx";
import LoginPage from "./login.jsx";
import SignupPage from "./signup.jsx";
import LanguagePage from "./language.jsx";
import Home from "./home.jsx";
import ProfilePage from "./profilepage.jsx";
import AdminLoginPage from "./adminlogin.jsx";
import AdminHome from "./adminhome.jsx";
import AddPlaylist from "./addplaylist.jsx";
import ManagePlaylist from "./manageplaylist.jsx";
import ManageUsers from "./manageusers.jsx";
import MusicPlayer from "./musicplayer.jsx"; 

export default function App() {
  const [currentPage, setCurrentPage] = useState("launch");
  const [musicPlayerData, setMusicPlayerData] = useState({
    emotion: "",
    language: ""
  });

  return (
    <>
      {currentPage === "launch" && (
        <Launch
          goToLogin={() => setCurrentPage("login")}
          goToSignup={() => setCurrentPage("signup")}
          goToAdminLogin={() => setCurrentPage("adminlogin")}
        />
      )}

      {currentPage === "login" && (
        <LoginPage
          goToSignup={() => setCurrentPage("signup")}
          goToHome={() => setCurrentPage("home")}
          goToLaunch={() => setCurrentPage("launch")}
        />
      )}

      {currentPage === "signup" && (
        <SignupPage
          goToLogin={() => setCurrentPage("login")}
          goToHome={() => setCurrentPage("home")}
        />
      )}

      {currentPage === "language" && (
        <LanguagePage 
          goToHome={() => setCurrentPage("home")}
          goToMusicPlayer={(emotion, language) => {
            setMusicPlayerData({ emotion, language });
            setCurrentPage("musicplayer");
          }}
          detectedEmotion={musicPlayerData.emotion}
        />
      )}

      {currentPage === "home" && (
        <Home
          goToProfile={() => setCurrentPage("profile")}
          goToLaunch={() => setCurrentPage("launch")}
          goToLanguage={(emotion) => {
            setMusicPlayerData(prev => ({ ...prev, emotion }));
            setCurrentPage("language");
          }}
        />
      )}

      {currentPage === "profile" && (
        <ProfilePage goBack={() => setCurrentPage("home")} />
      )}

      {currentPage === "adminlogin" && (
        <AdminLoginPage
          goToAdminHome={() => setCurrentPage("adminhome")}
          goToUserLogin={() => setCurrentPage("login")}
          goToLaunch={() => setCurrentPage("launch")}
        />
      )}

      {currentPage === "adminhome" && (
        <AdminHome 
          goToLaunch={() => setCurrentPage("launch")}
          goToAddPlaylist={() => setCurrentPage("addplaylist")}
          goToManagePlaylist={() => setCurrentPage("manageplaylist")}
          goToManageUsers={() => setCurrentPage("manageusers")}
        />
      )}

      {currentPage === "addplaylist" && (
        <AddPlaylist goBack={() => setCurrentPage("adminhome")} />
      )}

      {currentPage === "manageplaylist" && (
        <ManagePlaylist goBack={() => setCurrentPage("adminhome")} />
      )}

      {currentPage === "manageusers" && (
        <ManageUsers goBack={() => setCurrentPage("adminhome")} />
      )}

      
      {currentPage === "musicplayer" && (
        <MusicPlayer 
          goBack={() => setCurrentPage("language")} 
          detectedEmotion={musicPlayerData.emotion}
          selectedLanguage={musicPlayerData.language}
        />
      )}
    </>
  );
}