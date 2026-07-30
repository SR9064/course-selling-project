import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../utils/utils";

function ManageStaff() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("adminToken");

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${BACKEND_URL}/admin/staff`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStaffList(response.data.staff || []);
    } catch (error) {
      console.error("Error fetching staff:", error);
      toast.error(error.response?.data?.message || "Failed to fetch staff");
      if (error.response?.status === 403) {
        navigate("/admin/dashboard");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      toast.error("Please login as admin");
      navigate("/admin/login");
      return;
    }
    fetchStaff();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateStaff = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);
      const response = await axios.post(
        `${BACKEND_URL}/admin/staff/create`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(response.data.message || "Staff account created");
      setFormData({ firstName: "", lastName: "", email: "", password: "" });
      fetchStaff();
    } catch (error) {
      console.error("Error creating staff:", error);
      toast.error(error.response?.data?.message || "Failed to create staff account");
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteStaff = async (id) => {
    try {
      const response = await axios.delete(`${BACKEND_URL}/admin/staff/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(response.data.message || "Staff account removed");
      setStaffList((prev) => prev.filter((s) => s._id !== id));
    } catch (error) {
      console.error("Error deleting staff:", error);
      toast.error(error.response?.data?.message || "Failed to remove staff account");
    }
  };

  return (
    <div className="min-h-screen paper-texture p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <h1 className="text-3xl font-heading font-bold text-mahogany">Manage Staff</h1>
          <Link
            to="/admin/dashboard"
            className="btn-rock px-5 py-2 rounded-sm font-heading text-sm hover:animate-glowPulse transition-all duration-300"
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Create Staff Form */}
        <div className="bg-parchmentDark antique-border rounded-sm p-6 mb-10 animate-fadeIn">
          <h2 className="font-heading font-semibold text-lg text-ink mb-4">
            Add New Staff Member
          </h2>
          <form onSubmit={handleCreateStaff} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink font-body focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
            <input
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink font-body focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink font-body focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Temporary Password"
              value={formData.password}
              onChange={handleChange}
              className="bg-parchment border border-sepia/50 rounded-sm px-4 py-2 text-ink font-body focus:outline-none focus:ring-2 focus:ring-gold"
              required
            />
            <button
              type="submit"
              disabled={creating}
              className="btn-rock sm:col-span-2 py-3 rounded-sm font-heading font-semibold hover:animate-glowPulse transition-all duration-300 disabled:opacity-50"
            >
              {creating ? "Creating..." : "Create Staff Account"}
            </button>
          </form>
        </div>

        {/* Staff List */}
        <div>
          <h2 className="font-heading font-semibold text-lg text-ink mb-4">
            Current Staff
          </h2>

          {loading ? (
            <p className="text-ink/60 font-body italic">Loading staff records...</p>
          ) : staffList.length === 0 ? (
            <p className="text-ink/60 font-body italic">No staff accounts yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {staffList.map((staff, i) => (
                <div
                  key={staff._id}
                  className="bg-parchmentDark antique-border rounded-sm p-5 animate-fadeIn"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <h3 className="font-heading font-bold text-ink">
                    {staff.firstName} {staff.lastName}
                  </h3>
                  <p className="text-ink/70 font-body text-sm mb-4">{staff.email}</p>
                  <button
                    onClick={() => handleDeleteStaff(staff._id)}
                    className="w-full bg-red-900/80 text-parchment font-body py-2 rounded-sm hover:bg-red-900 transition-colors duration-300"
                  >
                    Remove Staff
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageStaff;
