import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./LeftMenu.css";

const LeftMenu = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/profile", label: "My Profile" },
    { path: "/changepassword", label: "Change Password" },
    { path: "/products", label: "Products" },
  ];

  return (
    <div className="left-menu">
      <nav className="menu-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`menu-item ${location.pathname === item.path ? "active" : ""}`}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default LeftMenu;
