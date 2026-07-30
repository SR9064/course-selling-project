import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import logo from "../assets/logo.webp";
import { BACKEND_URL } from "../utils/utils";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${BACKEND_URL}/user/signin`,
        { email, password },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          token: response.data.token,
          user: response.data.user,
        })
      );

      toast.success("Login successful!");
      navigate("/courses");
    } catch (error) {
      if (error.response) {
        setErrorMessage(error.response.data.message || "Login failed. Try again!");
      } else {
        setErrorMessage("Network error. Check your backend connection.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center paper-texture relative overflow-hidden">
      {/* Decorative newspaper-clip sticker */}
      <div className="hidden md:block absolute top-16 left-16 newspaper-clip px-6 py-3 animate-fadeIn">
        <p className="font-heading text-xs uppercase tracking-widest text-sepia">
          Est. Learning Since Day One
        </p>
      </div>

      <div className="bg-parchmentDark antique-border rounded-sm p-8 w-[450px] mx-4 animate-fadeIn">
        <header className="flex flex-col items-center mb-6">
          <img src={logo} alt="Logo" className="w-14 h-14 rounded-full border-2 border-sepia mb-3" />
          <h2 className="text-3xl font-heading font-bold text-mahogany">CourseHaven</h2>
        </header>

        <h3 className="text-center text-lg font-heading text-ink mb-1">
          Welcome Back
        </h3>
        <p className="text-center text-ink/70 font-body italic mb-6">
          Log in to access your paid content
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sepia font-body mb-1">Email</label>
            <input
              type="email"
              className="w-full p-3 rounded-sm bg-parchment border border-sepia/50 text-ink focus:outline-none focus:ring-2 focus:ring-gold font-body"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sepia font-body mb-1">Password</label>
            <input
              type="password"
              className="w-full p-3 rounded-sm bg-parchment border border-sepia/50 text-ink focus:outline-none focus:ring-2 focus:ring-gold font-body"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            Login
          </button>
        </form>

        <p className="text-ink/70 mt-5 text-center font-body">
          Don't have an account?{" "}
          <Link to="/signup" className="text-mahogany font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
