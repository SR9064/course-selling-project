import React, { useState } from "react";
import logo from "../assets/logo.webp";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { BACKEND_URL } from "../utils/utils";

function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const response = await axios.post(
        `${BACKEND_URL}/user/signup`,
        { firstName, lastName, email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      toast.success(response.data.message || "Signup succeeded!");
      navigate("/login");
    } catch (error) {
      const msg = error.response?.data?.message || "Signup failed. Please try again.";
      setErrorMessage(msg);
      toast.error("Signup failed!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center paper-texture relative overflow-hidden py-10">
      {/* Decorative newspaper-clip sticker */}
      <div className="hidden md:block absolute bottom-16 right-16 newspaper-clip px-6 py-3 animate-fadeIn">
        <p className="font-heading text-xs uppercase tracking-widest text-sepia">
          Join The Chronicle Today
        </p>
      </div>

      <div className="bg-parchmentDark antique-border rounded-sm p-8 w-[480px] mx-4 animate-fadeIn">
        <header className="flex flex-col items-center mb-6">
          <img src={logo} alt="Logo" className="w-14 h-14 rounded-full border-2 border-sepia mb-3" />
          <h2 className="text-3xl font-heading font-bold text-mahogany">CourseHaven</h2>
        </header>

        <h3 className="text-center text-lg font-heading text-ink mb-1">
          Create Your Account
        </h3>
        <p className="text-center text-ink/70 font-body italic mb-6">
          Just sign up to join us!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sepia font-body mb-1">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full p-3 rounded-sm bg-parchment border border-sepia/50 text-ink focus:outline-none focus:ring-2 focus:ring-gold font-body"
                placeholder="First name"
                required
              />
            </div>
            <div>
              <label className="block text-sepia font-body mb-1">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full p-3 rounded-sm bg-parchment border border-sepia/50 text-ink focus:outline-none focus:ring-2 focus:ring-gold font-body"
                placeholder="Last name"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sepia font-body mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-sm bg-parchment border border-sepia/50 text-ink focus:outline-none focus:ring-2 focus:ring-gold font-body"
              placeholder="name@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sepia font-body mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded-sm bg-parchment border border-sepia/50 text-ink focus:outline-none focus:ring-2 focus:ring-gold font-body"
              placeholder="********"
              required
            />
          </div>

          {errorMessage && (
            <p className="text-red-700 text-center font-body">{errorMessage}</p>
          )}

          <button
            type="submit"
            className="btn-rock w-full py-3 rounded-sm font-heading font-semibold tracking-wide animate-glowPulse transition-all duration-300"
          >
            Sign Up
          </button>
        </form>

        <p className="text-ink/70 mt-5 text-center font-body">
          Already have an account?{" "}
          <Link to="/login" className="text-mahogany font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
