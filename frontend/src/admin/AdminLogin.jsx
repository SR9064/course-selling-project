import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("https://course-selling-project-1.onrender.com/api/v1/admin/login", {
        email,
        password,
      });

      localStorage.setItem("adminToken", response.data.token);
      localStorage.setItem("adminEmail", response.data.admin.email);
localStorage.setItem("adminRole", response.data.admin.role);



      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center paper-texture relative overflow-hidden">
      <div className="hidden md:block absolute top-16 right-16 newspaper-clip px-6 py-3 animate-fadeIn">
        <p className="font-heading text-xs uppercase tracking-widest text-sepia">
          Administrator's Desk
        </p>
      </div>

      <div className="bg-parchmentDark antique-border rounded-sm p-8 w-full max-w-sm mx-4 animate-fadeIn">
        <h2 className="text-2xl font-heading font-bold text-mahogany text-center mb-1">
          Admin Login
        </h2>
        <div className="w-20 h-px bg-sepia mx-auto mb-6" />

        {error && (
          <p className="text-red-700 font-body text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-4 font-body">
          <div>
            <label className="block text-sepia mb-1">Email</label>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sepia mb-1">Password</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
          </div>
          <button
            type="submit"
            className="btn-rock w-full py-3 rounded-sm font-heading font-semibold tracking-wide animate-glowPulse transition-all duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-ink/70 font-body text-sm mt-5">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/admin/signup")}
            className="text-mahogany font-semibold cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
