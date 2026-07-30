import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../utils/utils";

function OurCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    if (!token) {
      toast.error("Please login as admin");
      navigate("/admin/login");
      return;
    }

    const fetchCourses = async () => {
      try {
        const response = await axios.get(`${BACKEND_URL}/admin/course/bulk`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCourses(response.data.courses || []);
      } catch (error) {
        console.log("Error fetching courses:", error);
        toast.error("Failed to fetch courses");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, [token, navigate]);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `${BACKEND_URL}/admin/course/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(response.data.message || "Course deleted successfully");
      setCourses((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      console.log("Error deleting course:", error);
      toast.error(error.response?.data?.message || "Failed to delete course");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen paper-texture flex justify-center items-center">
        <p className="text-ink/60 font-body italic">Fetching your ledger...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen paper-texture p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <h1 className="text-3xl font-heading font-bold text-mahogany">
            Our Courses
          </h1>
          <Link
            to="/admin/dashboard"
            className="btn-rock px-5 py-2 rounded-sm font-heading text-sm hover:animate-glowPulse transition-all duration-300"
          >
            Go to Dashboard
          </Link>
        </div>

        {courses.length === 0 ? (
          <p className="text-center text-ink/60 font-body italic">
            No courses created yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <div
                key={course._id}
                className="bg-parchmentDark antique-border rounded-sm p-4 hover:-translate-y-1 transition-all duration-300 animate-fadeIn"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <img
                  src={course.imageUrl || "https://via.placeholder.com/300x200"}
                  alt={course.title}
                  className="h-40 w-full object-cover rounded-sm border border-sepia/30"
                />
                <h2 className="font-heading font-bold text-xl mt-4 text-ink">
                  {course.title}
                </h2>
                <p className="text-ink/70 font-body text-sm mt-2">
                  {course.description}
                </p>
                <div className="mt-4 text-mahogany font-heading font-bold text-lg">
                  ₹{course.price}
                </div>

                <div className="flex justify-between gap-3 mt-4">
                  <Link
                    to={`/admin/update-course/${course._id}`}
                    className="flex-1 text-center bg-parchment border border-sepia/40 text-ink font-body py-2 rounded-sm hover:bg-aged transition-colors duration-300"
                  >
                    Update
                  </Link>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="flex-1 bg-red-900/80 text-parchment font-body py-2 rounded-sm hover:bg-red-900 transition-colors duration-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OurCourses;
