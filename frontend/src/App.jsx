import React from "react";
import { Routes, Route } from "react-router-dom";

// User Components
import Home from "./components/Home";
import Courses from "./components/Courses";
import Buy from "./components/Buy";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Purchases from "./components/Purchases";

// Pages
import Profile from "./pages/profile";

// Admin Components
import AdminLogin from "./admin/AdminLogin";
import AdminSignup from "./admin/AdminSignup";
import Dashboard from "./admin/Dashboard";
import CourseCreate from "./admin/CourseCreate";
import UpdateCourse from "./admin/UpdateCourse";
import OurCourses from "./admin/OurCourses";
import ManageStaff from "./admin/ManageStaff";

function App() {
  return (
    <Routes>
      {/* User Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/buy/:courseId" element={<Buy />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/purchases" element={<Purchases />} />
      <Route path="/profile" element={<Profile />} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/signup" element={<AdminSignup />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/create-course" element={<CourseCreate />} />
      <Route path="/admin/update-course/:id" element={<UpdateCourse />} />
      <Route path="/admin/our-courses" element={<OurCourses />} />
      <Route path="/admin/manage-staff" element={<ManageStaff />} />
    </Routes>
  );
}

export default App;
