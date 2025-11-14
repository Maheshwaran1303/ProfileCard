import React from "react";
import "./ProfileCard.css";  // External CSS

const ProfileCard = () => {
  // Inline styles
  const cardStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    width: "280px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif"
  };

  const nameStyle = {
    color: "#333",
    fontSize: "22px",
    marginBottom: "8px"
  };

  return (
    <div style={cardStyle} className="profile-card">
      <h2 style={nameStyle}>Mahesh</h2>
      <p className="profile-age">Age: 25</p>
      <p className="profile-location">Location: New York, USA</p>
    </div>
  );
};

export default ProfileCard;
