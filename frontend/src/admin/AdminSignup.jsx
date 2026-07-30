import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminSignup = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    inviteCode: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post("https://course-selling-project-1.onrender.com/api/v1/admin/signup", formData);
      navigate("/admin/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center paper-texture relative overflow-hidden">
      <div className="hidden md:block absolute bottom-16 left-16 newspaper-clip px-6 py-3 animate-fadeIn">
        <p className="font-heading text-xs uppercase tracking-widest text-sepia">
          New Administrator
        </p>
      </div>

      <div className="bg-parchmentDark antique-border rounded-sm p-8 w-full max-w-sm mx-4 animate-fadeIn">
        <h2 className="text-2xl font-heading font-bold text-mahogany text-center mb-1">
          Admin Signup
        </h2>
        <div className="w-20 h-px bg-sepia mx-auto mb-6" />

        {error && (
          <p className="text-red-700 font-body text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleSignup} className="space-y-4 font-body">
          <div>
            <label className="block text-sepia mb-1">First Name</label>
            <input
              name="firstName"
              type="text"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sepia mb-1">Last Name</label>
            <input
              name="lastName"
              type="text"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sepia mb-1">Email</label>
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sepia mb-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sepia mb-1">Invite Code</label>
            <input
              name="inviteCode"
              type="password"
              placeholder="Enter admin invite code"
              value={formData.inviteCode}
              onChange={handleChange}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
            <p className="text-ink/50 text-xs mt-1 italic">
              Required to prevent unauthorized admin signups.
            </p>
          </div>
          <button
            type="submit"
            className="btn-rock w-full py-3 rounded-sm font-heading font-semibold tracking-wide animate-glowPulse transition-all duration-300"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-ink/70 font-body text-sm mt-5">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/admin/login")}
            className="text-mahogany font-semibold cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminSignup;
