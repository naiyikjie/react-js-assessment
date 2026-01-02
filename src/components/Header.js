import React from "react";
import { Link, useNavigate } from "react-router-dom";
import PropTypes from 'prop-types';
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/authService";
import "./Header.css";

const Header = ({ showLogin = false, title = "Dashboard" }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authService.logout();
      logout();
      navigate("/dashboard");
    } catch (error) {
      console.error("Logout failed:", error);
      logout();
      navigate("/dashboard");
    }
  };

  const renderAuthSection = () => {
    if (isAuthenticated()) {
      return (
        <div className="header-auth">
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      );
    }

    if (showLogin) {
      return (
        <Link to="/signin" className="login-btn">
          Login
        </Link>
      );
    }

    return null;
  };

  // Change title to welcome message if authenticated
  const displayTitle = isAuthenticated() ? `Welcome, ${user?.username}!` : title;

  return (
    <div className="header">
      <span className="header-title">{displayTitle}</span>
      <div className="header-right">
        <span className="header-time">Time: {new Date().toLocaleTimeString()}</span>
        {renderAuthSection()}
      </div>
    </div>
  );
};

Header.propTypes = {
  showLogin: PropTypes.bool,
  title: PropTypes.string,
};

export default Header;
