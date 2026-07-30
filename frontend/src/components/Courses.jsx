import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiSearch } from "react-icons/fi";
import { FaCircleUser } from "react-icons/fa6";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { BACKEND_URL } from "../utils/utils";
import Sidebar from "./Sidebar";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!user?.token;

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BACKEND_URL}/course/courses`);
        setCourses(response.data.courses || []);
      } catch (error) {
        console.error("Error fetching courses:", error);
        toast.error("Failed to load courses");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen paper-texture">
      <Sidebar active="courses" />

      <main className="flex-1 pt-6 pb-12 px-4 md:px-8 md:ml-64">
        <div className="max-w-6xl mx-auto">
          <header className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <h1 className="text-3xl font-heading font-bold text-mahogany">Course Catalog</h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center bg-parchmentDark border border-sepia/40 rounded-sm overflow-hidden">
                <input
                  type="text"
                  placeholder="Search the archives..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 w-56 text-sm bg-transparent text-ink font-body focus:outline-none placeholder:text-ink/50"
                />
                <button className="p-2 text-sepia" aria-label="Search">
                  <FiSearch />
                </button>
              </div>

              {isLoggedIn && (
                <div className="flex items-center gap-2">
                  <FaCircleUser className="text-3xl text-mahogany" />
                  <span className="font-heading font-medium text-ink">
                    {user?.user?.firstName || "User"}
                  </span>
                </div>
              )}
            </div>
          </header>

          <div className="overflow-y-auto">
            {loading ? (
              <p className="text-center text-ink/60 font-body italic">Unrolling the scrolls...</p>
            ) : filteredCourses.length === 0 ? (
              <p className="text-center text-ink/60 font-body italic">
                {searchTerm ? "No matching courses found." : "No courses posted yet."}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredCourses.map((course, i) => (
                  <div
                    key={course._id}
                    className="bg-parchmentDark antique-border rounded-sm p-4 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 animate-fadeIn"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="h-40 w-full rounded-sm overflow-hidden mb-4 border border-sepia/30">
                      <img
                        src={course.imageUrl || "/default-course.png"}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h2 className="font-heading font-bold text-lg mb-2 text-ink">{course.title}</h2>
                    <p className="text-ink/70 font-body text-sm mb-4">
                      {course.description?.length > 120
                        ? `${course.description.slice(0, 120)}...`
                        : course.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xl font-heading font-bold text-mahogany">₹{course.price}</div>
                    </div>

                    <Link
                      to={isLoggedIn ? `/buy/${course._id}` : "/login"}
                      className="btn-rock block text-center py-2 rounded-sm font-heading text-sm hover:animate-glowPulse transition-all duration-300"
                    >
                      Buy Now
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Courses;
