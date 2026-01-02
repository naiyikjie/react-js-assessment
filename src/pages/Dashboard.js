import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";
import "./Dashboard.css";

const Dashboard = () => {
  const [showWarning, setShowWarning] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const hasSeenWarning = localStorage.getItem("hasSeenWarning");
    if (!hasSeenWarning && !isAuthenticated()) {
      setShowWarning(true);
    }
  }, [isAuthenticated]);

  const closeWarning = () => {
    setShowWarning(false);
    localStorage.setItem("hasSeenWarning", "true");
  };

  const handleOverlayKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      e.preventDefault();
      closeWarning();
    }
  };

  return (
    <>
      {showWarning && (
        <div className="warning-popup">
          <button
            className="popup-overlay"
            onClick={closeWarning}
            onKeyDown={handleOverlayKeyDown}
            aria-label="Close warning popup"
            type="button"
          />
          <div className="popup-content">
            <button className="close-btn" onClick={closeWarning}>
              ×
            </button>
            <h3>WARNING</h3>
            <p>Welcome to the React Assessment Dashboard</p>
          </div>
        </div>
      )}

      <Layout
        headerTitle="Dashboard"
        customBreadcrumbs={[{ label: "Dashboard" }]}
        fullHeight={!isAuthenticated()}
      >
        {isAuthenticated() ? (
          <div className="dashboard-content">
            <h2>Dashboard Content</h2>
            <p>Welcome to your dashboard!</p>
          </div>
        ) : (
          <div className="google-fullpage">
            <iframe
              src="https://www.google.com/webhp?igu=1"
              width="100%"
              height="100%"
              frameBorder="0"
              title="Google Search"
              className="google-iframe-fullpage"
            />
          </div>
        )}
      </Layout>
    </>
  );
};

export default Dashboard;
