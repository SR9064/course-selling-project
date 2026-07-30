import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { BACKEND_URL } from "../utils/utils";

function UpdateCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      toast.error("Please login as admin");
      navigate("/admin/login");
      return;
    }

    const fetchCourse = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/admin/course/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const course = data.course;
        setTitle(course.title);
        setDescription(course.description);
        setPrice(course.price);
        setImageUrl(course.imageUrl);
        setVideoUrl(course.videoUrl || "");
      } catch (error) {
        console.log("Error fetching course:", error);
        toast.error("Failed to load course");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id, navigate]);

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("adminToken");
    if (!token) {
      toast.error("Please login as admin");
      return;
    }

    try {
      setSaving(true);
      const { data } = await axios.put(
        `${BACKEND_URL}/admin/course/${id}`,
        { title, description, price, imageUrl, videoUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(data.message || "Course updated successfully");
      navigate("/admin/our-courses");
    } catch (error) {
      console.error("Error updating course:", error);
      toast.error(error.response?.data?.message || "Error updating course");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen paper-texture flex justify-center items-center">
        <p className="text-ink/60 font-body italic">Loading course details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen paper-texture py-14 px-4">
      <div className="max-w-3xl mx-auto bg-parchmentDark antique-border rounded-sm p-8 animate-fadeIn">
        <h3 className="text-2xl font-heading font-bold text-mahogany mb-1">
          Update Course
        </h3>
        <div className="w-24 h-px bg-sepia mb-8" />

        <form onSubmit={handleUpdateCourse} className="space-y-6 font-body">
          <div>
            <label className="block text-sepia mb-1">Title</label>
            <input
              type="text"
              placeholder="Enter course title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-parchment border border-sepia/50 rounded-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>

          <div>
            <label className="block text-sepia mb-1">Description</label>
            <textarea
              placeholder="Enter description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 bg-parchment border border-sepia/50 rounded-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>

          <div>
            <label className="block text-sepia mb-1">Price (₹)</label>
            <input
              type="number"
              placeholder="Enter price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full px-3 py-2 bg-parchment border border-sepia/50 rounded-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>

          <div>
            <label className="block text-sepia mb-1">Image URL</label>
            <input
              type="text"
              placeholder="Enter image URL"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-2 bg-parchment border border-sepia/50 rounded-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
            />
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Preview"
                className="mt-4 w-full max-w-sm rounded-sm border border-sepia/40"
              />
            )}
          </div>

          <div>
            <label className="block text-sepia mb-1">YouTube Video URL</label>
            <input
              type="text"
              placeholder="https://youtube.com/watch?v=..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full px-3 py-2 bg-parchment border border-sepia/50 rounded-sm text-ink focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn-rock w-full py-3 rounded-sm font-heading font-semibold tracking-wide animate-glowPulse transition-all duration-300 disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update Course"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateCourse;
