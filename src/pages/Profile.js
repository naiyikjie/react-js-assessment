import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { profileService } from "../services/profileService";
import "./Profile.css";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");
        const profileData = await profileService.getProfile();
        console.log("API Response:", profileData);
        console.log("Setting profile to:", profileData.data);
        setProfile(profileData.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <Layout
      headerTitle="My Profile"
      customBreadcrumbs={[{ label: "Dashboard", link: "/dashboard" }, { label: "Profile" }]}
    >
      <div className="profile-container">
        <h2>My Profile</h2>

        {loading && (
          <div className="profile-loading">
            <p>Loading profile...</p>
          </div>
        )}

        {error && (
          <div className="profile-error">
            <p>{error}</p>
          </div>
        )}

        <div className="profile-content">
          <div className="profile-field">
            <label>Username:</label>
            <span>{profile?.username || "-"}</span>
          </div>

          <div className="profile-field">
            <label>Email:</label>
            <span>{profile?.email || "-"}</span>
          </div>

          <div className="profile-field">
            <label>Full Name:</label>
            <span>
              {profile?.profile?.firstName && profile?.profile?.lastName
                ? `${profile.profile.firstName} ${profile.profile.lastName}`
                : "-"}
            </span>
          </div>

          <div className="profile-field">
            <label>Phone:</label>
            <span>{profile?.profile?.phone || "-"}</span>
          </div>

          <div className="profile-field">
            <label>Address:</label>
            <span>{profile?.profile?.address || "-"}</span>
          </div>

          <div className="profile-field">
            <label>City:</label>
            <span>
              {profile?.profile?.city && profile?.profile?.state
                ? `${profile.profile.city}, ${profile.profile.state}`
                : "-"}
            </span>
          </div>

          <div className="profile-field">
            <label>Country:</label>
            <span>{profile?.profile?.country || "-"}</span>
          </div>

          {profile?.lastLogin && (
            <div className="profile-field">
              <label>Last Login:</label>
              <span>{new Date(profile.lastLogin).toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
