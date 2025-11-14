import React from "react";
import ProfileCard from "./components/ProfileCard";


const App = () => {
  return (
    <div style={{ 
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f2f2f2"
    }}>
      <ProfileCard />
    </div>
  );
};

export default App;
