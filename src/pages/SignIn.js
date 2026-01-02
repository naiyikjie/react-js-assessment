import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authService } from "../services/authService";
import Header from "../components/Header";
import Breadcrumb from "../components/Breadcrumb";
import "./SignIn.css";

const SignIn = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleBlur = (e) => {
    const { name, value } = e.target;

    // Show error if field is empty when user leaves it
    if (!value.trim()) {
      setErrors((prev) => ({
        ...prev,
        [name]: name === "username" ? "Username is required" : "Password is required",
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
      console.log("Username error added");
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
      console.log("Password error added");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const response = await authService.login(formData.username, formData.password);

      if (response.success) {
        login(response.data.user, response.data.token);
        navigate("/dashboard");
      } else {
        setErrors({ general: response.message || "Login failed" });
      }
    } catch (error) {
      setErrors({ general: error.message || "Login failed" });
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.username.trim() && formData.password.trim();

  // Custom breadcrumbs for SignIn page
  const breadcrumbs = [{ label: "Dashboard", link: "/dashboard" }, { label: "Sign In" }];

  return (
    <div className="signin-page">
      {/* Header Component */}
      <Header title="Sign In" />

      {/* Breadcrumb Component */}
      <Breadcrumb customBreadcrumbs={breadcrumbs} />

      {/* SignIn Form Content */}
      <div className="signin-container">
        <h2>Sign-In</h2>
        <p>Sign In to start your session</p>

        {errors.general && <div className="general-error">{errors.general}</div>}

        <form onSubmit={handleSubmit} className="signin-form">
          <div className="form-group">
            <div className="input-container">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Username"
                className={errors.username ? "error" : ""}
              />
            </div>
            {errors.username && <div className="field-error">{errors.username}</div>}
          </div>

          <div className="form-group">
            <div className="input-container">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Password"
                className={errors.password ? "error" : ""}
              />
            </div>
            {errors.password && <div className="field-error">{errors.password}</div>}
          </div>

          <div className="forgot-password">
            <Link to="/forgetpassword">I forgot my password</Link>
          </div>

          <button type="submit" className="signin-btn" disabled={!isFormValid || loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
