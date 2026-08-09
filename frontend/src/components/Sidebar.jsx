import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RiHome2Fill } from "react-icons/ri";
import { FaDiscourse } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { IoMdSettings } from "react-icons/io";
import { IoLogIn, IoLogOut } from "react-icons/io5";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "../assets/logo.webp";
import toast from "react-hot-toast";

function Sidebar({ active }) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!user?.token;

  const handleLogout = () => {
    localStorage.removeItem("user");
    toast.success("Logged out successfully!");
    setIsOpen(false);
    navigate("/");
  };

  const linkClass = (name) =>
    `flex items-center transition-colors ${
      active === name ? "text-gold font-semibold" : "text-parchment/80 hover:text-gold"
    }`;

  return (
    <>
      {/* Mobile hamburger toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-30 text-2xl text-parchment bg-mahogany p-2 rounded-sm shadow-lg"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <HiX /> : <HiMenu />}
      </button>

      {/* Backdrop overlay — click to close on mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="md:hidden fixed inset-0 bg-black/50 z-10 animate-fadeIn"
        />
      )}

      {/* Sidebar itself */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-[#2b1d14] w-64 p-5 border-r-4 border-gold/40 z-20
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center mb-10 gap-3">
          <img src={logo} alt="Logo" className="rounded-full h-12 w-12 border-2 border-gold" />
          <h2 className="font-heading text-parchment text-lg">CourseHaven</h2>
        </div>

        <nav>
          <ul className="font-body">
            <li className="mb-6">
              <Link to="/" onClick={() => setIsOpen(false)} className={linkClass("home")}>
                <RiHome2Fill className="mr-3" /> Home
              </Link>
            </li>
            <li className="mb-6">
              <Link to="/courses" onClick={() => setIsOpen(false)} className={linkClass("courses")}>
                <FaDiscourse className="mr-3" /> Courses
              </Link>
            </li>
            <li className="mb-6">
              <Link to="/purchases" onClick={() => setIsOpen(false)} className={linkClass("purchases")}>
                <FaDownload className="mr-3" /> Purchases
              </Link>
            </li>
            <li className="mb-6">
              <Link to="/profile" onClick={() => setIsOpen(false)} className={linkClass("profile")}>
                <IoMdSettings className="mr-3" /> Settings
              </Link>
            </li>
            <li>
              {isLoggedIn ? (
                <button onClick={handleLogout} className="flex items-center text-red-400 hover:text-red-300 transition-colors">
                  <IoLogOut className="mr-3" /> Logout
                </button>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="flex items-center text-parchment/80 hover:text-gold transition-colors">
                  <IoLogIn className="mr-3" /> Login
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
