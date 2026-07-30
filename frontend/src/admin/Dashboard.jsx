import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import toast from "react-hot-toast";

function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("adminRole");
  const isSuperAdmin = role === "superadmin";

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    localStorage.removeItem("adminRole");
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen paper-texture">
      <div className="w-64 bg-[#2b1d14] p-5 border-r-4 border-gold/40">
        <div className="flex items-center flex-col mb-10">
          <img src={logo} alt="Admin" className="rounded-full h-20 w-20 border-2 border-gold" />
          <h2 className="font-heading text-lg text-parchment mt-4">Admin Dashboard</h2>
          <span className="text-gold/80 font-body text-xs mt-1 uppercase tracking-wide">
            {isSuperAdmin ? "Super Admin" : "Staff"}
          </span>
        </div>
        <nav className="flex flex-col space-y-4 font-body">
          <Link to="/admin/our-courses">
            <button className="w-full btn-rock py-2 rounded-sm hover:animate-glowPulse transition-all duration-300">
              Our Courses
            </button>
          </Link>
          <Link to="/admin/create-course">
            <button className="w-full btn-rock py-2 rounded-sm hover:animate-glowPulse transition-all duration-300">
              Create Course
            </button>
          </Link>

          {isSuperAdmin && (
            <Link to="/admin/manage-staff">
              <button className="w-full btn-rock py-2 rounded-sm hover:animate-glowPulse transition-all duration-300">
                Manage Staff
              </button>
            </Link>
          )}

          <Link to="/">
            <button className="w-full bg-parchmentDark text-ink border border-sepia/40 py-2 rounded-sm hover:bg-aged transition-colors duration-300">
              Home
            </button>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full bg-red-900/80 text-parchment border border-red-800 py-2 rounded-sm hover:bg-red-900 transition-colors duration-300"
          >
            Logout
          </button>
        </nav>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-heading font-bold text-mahogany mb-3 animate-fadeIn">
          Welcome, {isSuperAdmin ? "Super Admin" : "Staff"}
        </h1>
        <div className="w-32 h-px bg-sepia mb-4" />
        <p className="text-ink/60 font-body italic animate-fadeIn">
          Manage your courses from the desk on the left.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
