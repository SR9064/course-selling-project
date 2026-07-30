import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../utils/utils";
import Sidebar from "../components/Sidebar";

function Profile() {
  const navigate = useNavigate();
  const [storedUser, setStoredUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : null;
    setStoredUser(parsed);

    if (parsed?.user) {
      setFormData({
        firstName: parsed.user.firstName || "",
        lastName: parsed.user.lastName || "",
        email: parsed.user.email || "",
        password: "",
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = storedUser.token;

      await axios.put(
        `${BACKEND_URL}/user/update`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Profile updated successfully!");

      const updatedUser = {
        ...storedUser,
        user: { ...storedUser.user, firstName: formData.firstName, lastName: formData.lastName },
      };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setStoredUser(updatedUser);
      setFormData({ ...formData, password: "" });
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (!storedUser) {
    return (
      <div className="min-h-screen paper-texture flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-heading font-semibold text-mahogany mb-4">
          You're not logged in
        </h2>
        <button
          onClick={() => navigate("/login")}
          className="btn-rock px-6 py-3 rounded-sm font-heading text-sm animate-glowPulse"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen paper-texture">
      <Sidebar active="profile" />

      <main className="flex-1 md:ml-64 flex flex-col items-center justify-center px-4 py-16">
        <div className="bg-parchmentDark antique-border rounded-sm p-8 w-full max-w-md text-center animate-fadeIn">
          <FaUserCircle className="text-6xl text-mahogany mb-3 mx-auto" />
          <h2 className="text-2xl font-heading font-bold text-ink mb-1">Member Profile</h2>
          <div className="w-24 h-px bg-sepia mx-auto mb-6" />

          <form onSubmit={handleUpdate} className="space-y-4 text-left font-body">
            <div>
              <label className="block text-sepia mb-1">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                required
              />
            </div>

            <div>
              <label className="block text-sepia mb-1">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
                required
              />
            </div>

            <div>
              <label className="block text-sepia mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                className="w-full bg-aged/40 border border-sepia/30 rounded-sm px-4 py-2 text-ink/60 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sepia mb-1">New Password (optional)</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter new password"
                className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-rock w-full py-3 rounded-sm font-heading font-semibold tracking-wide animate-glowPulse transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>

          <button
            onClick={() => navigate("/courses")}
            className="mt-6 px-6 py-2 bg-parchment border border-sepia/40 text-ink font-body rounded-sm hover:bg-aged transition-colors duration-300"
          >
            Back to Courses
          </button>
        </div>
      </main>
    </div>
  );
}

export default Profile;
