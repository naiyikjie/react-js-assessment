import React from "react";
import { Link, useLocation } from "react-router-dom";
import PropTypes from 'prop-types';
import "./Breadcrumb.css";

const Breadcrumb = ({ customBreadcrumbs = null }) => {
  const location = useLocation();

  // Default breadcrumb mapping
  const breadcrumbMap = {
    "/dashboard": "Dashboard",
    "/signin": "Sign In",
    "/forgotpassword": "Forgot Password",
    "/profile": "Profile",
    "/changepassword": "Change Password",
    "/products": "Products",
    "/unauthorized": "Unauthorized",
  };

  // If custom breadcrumbs provided, use them
  if (customBreadcrumbs) {
    return (
      <nav className="breadcrumb">
        {customBreadcrumbs.map((crumb, index) => (
          <span key={index} className="breadcrumb-item">
            {index > 0 && <span className="breadcrumb-separator"> / </span>}
            {crumb.link ? (
              <Link to={crumb.link} className="breadcrumb-link">
                {crumb.label}
              </Link>
            ) : (
              <span className="breadcrumb-current">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>
    );
  }

  // Auto-generate breadcrumbs from URL
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <nav className="breadcrumb">
      <Link to="/" className="breadcrumb-link">
        Dashboard
      </Link>
      {pathnames.map((pathname, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;
        const label = breadcrumbMap[routeTo] || pathname;

        return (
          <span key={routeTo} className="breadcrumb-item">
            <span className="breadcrumb-separator"> / </span>
            {isLast ? (
              <span className="breadcrumb-current">{label}</span>
            ) : (
              <Link to={routeTo} className="breadcrumb-link">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

Breadcrumb.propTypes = {
  customBreadcrumbs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      link: PropTypes.string,
    })
  ),
};

export default Breadcrumb;
