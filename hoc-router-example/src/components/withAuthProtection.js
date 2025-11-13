import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";

const withAuthProtection = (WrappedComponent) => {
  return (props) => {
    const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";
    const location = useLocation();

    useEffect(() => {
      if (!isAuthenticated) {
        // A subtle toast-style alert instead of blocking alert()
        const message = document.createElement("div");
        message.textContent = "🔒 Please log in to access this page.";
        Object.assign(message.style, {
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "#ffcc00",
          padding: "10px 20px",
          borderRadius: "8px",
          fontWeight: "bold",
          zIndex: 1000,
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        });
        document.body.appendChild(message);
        setTimeout(() => message.remove(), 2500);
      }
    }, [isAuthenticated]);

    if (!isAuthenticated) {
      // Redirect user to login, but keep the path they tried to visit
      return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withAuthProtection;