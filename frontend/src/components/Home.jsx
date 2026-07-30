import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.webp";

const Home = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center paper-texture text-ink relative overflow-hidden">
      {/* Decorative corner flourishes */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-sepia opacity-40 m-6 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-sepia opacity-40 m-6 pointer-events-none" />

      {/* Navbar */}
      <nav className="w-full flex items-center justify-between px-10 py-6 absolute top-0 left-0 z-10">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="CourseHaven"
            className="h-12 w-12 rounded-full shadow-md border-2 border-sepia"
          />
          <h1 className="text-2xl font-heading font-bold text-mahogany tracking-wide">
            CourseHaven
          </h1>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="bg-mahogany text-parchment font-heading font-medium px-6 py-2 rounded-sm antique-border hover:bg-ink transition-colors duration-300"
          >
            Login / Signup
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-parchmentDark antique-border rounded-sm overflow-hidden z-50 animate-fadeIn">
              <Link
                to="/login"
                className="block px-4 py-3 text-ink font-body hover:bg-aged transition-colors border-b border-sepia/30"
              >
                User Login
              </Link>
              <Link
                to="/signup"
                className="block px-4 py-3 text-ink font-body hover:bg-aged transition-colors border-b border-sepia/30"
              >
                User Signup
              </Link>
              <Link
                to="/admin/login"
                className="block px-4 py-3 text-mahogany font-body hover:bg-aged transition-colors border-b border-sepia/30"
              >
                Admin Login
              </Link>
              <Link
                to="/admin/signup"
                className="block px-4 py-3 text-mahogany font-body hover:bg-aged transition-colors"
              >
                Admin Signup
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="text-center mt-20 px-6 animate-fadeIn">
        <h1 className="text-6xl font-heading font-extrabold text-mahogany mb-2 tracking-wide">
          CourseHaven
        </h1>
        <div className="w-40 h-px bg-sepia mx-auto mb-6" />
        <p className="text-ink/80 text-lg mb-10 max-w-xl mx-auto font-body italic">
          Sharpen your skills with courses crafted by experts. Learn, grow,
          and achieve your goals with timeless, top-quality lessons.
        </p>

        <div className="flex gap-6 justify-center">
          <Link
            to="/courses"
            className="bg-mahogany text-parchment font-heading font-semibold px-8 py-3 rounded-sm antique-border hover:bg-ink transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore Courses
          </Link>
          <Link
            to="/courses"
            className="bg-parchmentDark text-ink font-heading font-semibold px-8 py-3 rounded-sm antique-border hover:bg-aged transition-all duration-300 hover:-translate-y-0.5"
          >
            Course Videos
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
