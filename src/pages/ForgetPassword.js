import React, { useState } from "react";
import { Link } from "react-router-dom";
import { authService } from "../services/authService";
import Header from "../components/Header";
import Breadcrumb from "../components/Breadcrumb";
import "./ForgetPassword.css";

const ForgetPassword = () => {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setUsername(e.target.value);
    if (error) {
      setError("");
    }
    if (success) {
      setSuccess("");
    }
  };

  const handleBlur = (e) => {
    const { value } = e.target;
    if (!value.trim()) {
      setError("Username is required");
    }
  };

  const validateForm = () => {
    if (!username.trim()) {
      setError("Username is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await authService.forgotPassword(username);

      if (response.success) {
        setSuccess("Temporary password has been sent to your email");
        setUsername("");
      } else {
        setError(response.message || "Reset password failed");
      }
    } catch (error) {
      setError(error.message || "Reset password failed");
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = username.trim();

  // Custom breadcrumbs
  const breadcrumbs = [
    { label: "Dashboard", link: "/" },
    { label: "Sign In", link: "/signin" },
    { label: "Forget Password" },
  ];

  return (
    <div className="forgot-password-page">
      {/* Header Component */}
      <Header title="Forget Password" />

      {/* Breadcrumb Component */}
      <Breadcrumb customBreadcrumbs={breadcrumbs} />

      {/* Forgot Password Form Content */}
      <div className="forgot-password-container">
        <h2>Forgot Password</h2>
        <p>Enter your username to reset your password</p>

        {/* Success Message */}
        {success && <div className="success-message">{success}</div>}

        {/* Error Message */}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="forgot-password-form">
          <div className="form-group">
            <div className="input-container">
              <input
                type="text"
                name="username"
                value={username}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Username"
                className={error ? "error" : ""}
              />
            </div>
            {error && <div className="field-error">{error}</div>}
          </div>

          <button type="submit" className="reset-password-btn" disabled={!isFormValid || loading}>
            {loading ? "Sending..." : "Reset Password"}
          </button>
        </form>

        <div className="forgot-password-links">
          <Link to="/signin">Back to Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
