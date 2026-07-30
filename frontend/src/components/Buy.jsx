import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import { BACKEND_URL } from "../utils/utils";
import Sidebar from "./Sidebar";

function Buy() {
  const { courseId } = useParams();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;

  useEffect(() => {
    if (!token) {
      toast.error("Please login to purchase a course");
      navigate("/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setFetching(true);
        const response = await axios.get(`${BACKEND_URL}/course/courses`);
        const found = response.data.courses.find((c) => c._id === courseId);

        if (!found) {
          setError("Course not found");
        } else {
          setCourse(found);
        }
      } catch (err) {
        setError("Error loading course details");
      } finally {
        setFetching(false);
      }
    };

    if (token) fetchCourse();
  }, [courseId, token]);

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${BACKEND_URL}/course/purchase/${courseId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(response.data.message || "Course purchased successfully!");
      navigate("/purchases");
    } catch (err) {
      if (err?.response?.status === 400) {
        toast.error("You have already purchased this course");
        navigate("/purchases");
      } else {
        toast.error(err?.response?.data?.message || "Purchase failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen paper-texture">
      <Sidebar active="courses" />

      <main className="flex-1 md:ml-64 flex items-center justify-center px-4 py-20">
        {fetching ? (
          <p className="text-ink/60 font-body italic">Preparing your order...</p>
        ) : error ? (
          <div className="bg-parchmentDark antique-border rounded-sm px-8 py-6 text-center animate-fadeIn">
            <p className="text-lg font-heading font-semibold text-mahogany">{error}</p>
            <Link
              to="/courses"
              className="btn-rock inline-block mt-4 px-6 py-2 rounded-sm font-heading text-sm animate-glowPulse"
            >
              Back to Courses
            </Link>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row w-full max-w-4xl gap-10 animate-fadeIn">
            <div className="w-full md:w-1/2 bg-parchmentDark antique-border rounded-sm p-8">
              <h1 className="text-2xl font-heading font-bold text-mahogany mb-1">Order Invoice</h1>
              <div className="w-full h-px bg-sepia/40 mb-6" />

              <div className="space-y-4 font-body">
                <div className="flex justify-between border-b border-dashed border-sepia/40 pb-2">
                  <span className="text-ink/70">Course Name</span>
                  <span className="text-ink font-semibold">{course.title}</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-sepia/40 pb-2">
                  <span className="text-ink/70">Total Price</span>
                  <span className="text-mahogany font-heading font-bold text-lg">₹{course.price}</span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center">
              <div className="bg-parchmentDark antique-border rounded-sm p-8 w-full">
                <h2 className="text-lg font-heading font-semibold text-ink mb-3">Confirm Purchase</h2>
                <p className="text-ink/60 font-body text-sm mb-6 italic">
                  Click below to unlock this course. Payment integration is coming soon.
                </p>
                <button
                  onClick={handlePurchase}
                  disabled={loading}
                  className="btn-rock w-full py-3 rounded-sm font-heading font-semibold tracking-wide animate-glowPulse transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? "Processing..." : `Buy Now — ₹${course.price}`}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Buy;
