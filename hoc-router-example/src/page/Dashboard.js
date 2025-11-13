import React from "react";
import { Link } from "react-router-dom";
import withAuthProtection from "../components/withAuthProtection";

const Dashboard = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa, #e3f2fd)",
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
        <h1 style={{ color: "#007bff", marginBottom: "15px" }}>📊 Dashboard</h1>
        <p style={{ fontSize: "16px", color: "#444", marginBottom: "25px" }}>
          Welcome back! You’ve successfully logged in to your account.  
          This is your protected area — accessible only to authenticated users.
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            background: "#007bff",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#0056b3")}
          onMouseOut={(e) => (e.target.style.background = "#007bff")}
        >
          ⬅️ Go to Home
        </Link>
      </div>
    </div>
  );
};

export default withAuthProtection(Dashboard);
