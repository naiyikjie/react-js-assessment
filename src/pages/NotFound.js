import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import "./NotFound.css";

const NotFound = () => {
  return (
    <Layout headerTitle="Page Not Found" customBreadcrumbs={[{ label: "404 - Not Found" }]}>
      <div className="notfound-container">
        <div className="notfound-content">
          <h1 className="notfound-title">404</h1>
          <h2 className="notfound-subtitle">Page Not Found</h2>
          <p className="notfound-message">The page you're looking for doesn't exist or has been moved.</p>

          <div className="notfound-actions">
            <Link to="/dashboard" className="notfound-btn primary">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
