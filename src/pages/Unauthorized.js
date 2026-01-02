import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import "./Unauthorized.css";

const Unauthorized = () => {
  return (
    <Layout headerTitle="Unauthorized Access" customBreadcrumbs={[{ label: "401 - Unauthorized" }]} showLogin={true}>
      <div className="unauthorized-container">
        <div className="unauthorized-content">
          <h1 className="unauthorized-title">401</h1>
          <h2 className="unauthorized-subtitle">Unauthorized Access</h2>
          <p className="unauthorized-message">You need to sign in to access this page.</p>

          <div className="unauthorized-actions">
            <Link to="/signin" className="unauthorized-btn primary">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Unauthorized;
