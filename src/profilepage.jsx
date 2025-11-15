import React, { useEffect, useState } from "react";
import ProfileCard from "./components/profilecard";
import EditProfile from "./EditProfile"; 

const ProfilePage = ({ goBack }) => {
  const [userData, setUserData] = useState({ username: "", email: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showEdit, setShowEdit] = useState(false); 

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("No authentication token found");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("http://127.0.0.1:8000/api/profile/", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${token}`,
          },
        });

        console.log("Profile response status:", res.status);

        if (res.ok) {
          const data = await res.json();
          console.log("Profile data:", data);
          setUserData(data);
        } else {
          const errorData = await res.json();
          console.error("Failed to load profile:", errorData);
          setError("Failed to load profile data");
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Error connecting to server");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleProfileUpdate = (updatedData) => {
    setUserData(updatedData);
    setShowEdit(false); 
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <h2 className="text-white text-lg">Loading profile...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900">
        <div className="text-center">
          <h2 className="text-red-400 text-lg mb-4">{error}</h2>
          <button 
            onClick={goBack}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <ProfileCard
        name={userData.username || "Guest"}
        email={userData.email || "N/A"}
        goBack={goBack}
        onEditProfile={() => setShowEdit(true)} 
      />
      
      
      {showEdit && (
        <EditProfile
          userData={userData}
          onSave={handleProfileUpdate}
          onCancel={() => setShowEdit(false)}
        />
      )}
    </div>
  );
};

export default ProfilePage;