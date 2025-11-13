
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #ffecd2, #fcb69f)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "50px 60px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
          textAlign: "center",
          width: "90%",
          maxWidth: "480px",
          animation: "fadeIn 1s ease-in-out",
        }}
      >
        <h1 style={{ color: "#ff7043", marginBottom: "20px" }}>🏠 Home Page</h1>
        <p style={{ fontSize: "16px", color: "#555", marginBottom: "30px" }}>
          Welcome! This is a public page accessible to everyone.
          Log in to access protected sections like the Dashboard.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <Link
            to="/login"
            style={{
              background: "#ff7043",
              color: "#fff",
              padding: "10px 22px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "bold",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#e64a19")}
            onMouseLeave={(e) => (e.target.style.background = "#ff7043")}
          >
            🔐 Login
          </Link>

          <Link
            to="/dashboard"
            style={{
              background: "#42a5f5",
              color: "#fff",
              padding: "10px 22px",
              borderRadius: "10px",
              textDecoration: "none",
              fontWeight: "bold",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#1e88e5")}
            onMouseLeave={(e) => (e.target.style.background = "#42a5f5")}
          >
            📊 Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
