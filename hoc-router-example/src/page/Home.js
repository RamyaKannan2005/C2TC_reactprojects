import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fceabb, #f8b500)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px 50px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
          width: "90%",
          maxWidth: "500px",
        }}
      >
        <h1 style={{ color: "#ff9800", marginBottom: "15px" }}>🏠 Home Page</h1>
        <p style={{ fontSize: "16px", color: "#444", marginBottom: "25px" }}>
          Welcome! This page is public — anyone can access it.  
          You can explore or log in to view protected content.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
          <Link
            to="/login"
            style={{
              background: "#ff9800",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#e68900")}
            onMouseOut={(e) => (e.target.style.background = "#ff9800")}
          >
            🔐 Go to Login
          </Link>

          <Link
            to="/dashboard"
            style={{
              background: "#2196f3",
              color: "white",
              padding: "10px 20px",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#0b7dda")}
            onMouseOut={(e) => (e.target.style.background = "#2196f3")}
          >
            📊 Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;