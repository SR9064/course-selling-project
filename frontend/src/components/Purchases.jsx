import React, { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../utils/utils";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Sidebar from "./Sidebar";

function Purchases() {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchPurchases = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BACKEND_URL}/user/purchases`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPurchases(response.data.purchases || []);
      } catch (error) {
        console.error("Error fetching purchases:", error);
        toast.error("Failed to load purchases");
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, [token, navigate]);

  return (
    <div className="flex min-h-screen paper-texture">
      <Sidebar active="purchases" />

      <main className="flex-1 md:ml-64 px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-heading font-bold text-mahogany">Your Collection</h1>
            <div className="w-32 h-px bg-sepia mx-auto mt-3" />
          </div>

          {loading ? (
            <p className="text-center text-ink/60 font-body italic">Retrieving your collection...</p>
          ) : purchases.length === 0 ? (
            <div className="flex flex-col justify-center items-center h-[40vh] text-center animate-fadeIn">
              <p className="text-ink/70 font-body italic mb-4">
                Your shelf is empty. No courses acquired yet.
              </p>
              <Link
                to="/courses"
                className="btn-rock px-6 py-3 rounded-sm font-heading text-sm animate-glowPulse"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {purchases.map((purchase, i) => (
                <div
                  key={purchase._id}
                  className="bg-parchmentDark antique-border rounded-sm overflow-hidden hover:-translate-y-1 transition-all duration-300 animate-fadeIn"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <img
                    src={purchase.course?.imageUrl || "/default-course.png"}
                    alt={purchase.course?.title || "Course"}
                    className="w-full h-44 object-cover border-b border-sepia/30"
                  />
                  <div className="p-5">
                    <h2 className="font-heading font-bold text-lg text-ink mb-2">
                      {purchase.course?.title || "Untitled Course"}
                    </h2>
                    <p className="text-ink/70 font-body text-sm mb-2">
                      Price: ₹{purchase.course?.price ?? "0"}
                    </p>
                    <span className="inline-block bg-gold/20 text-mahogany font-body text-xs font-semibold px-3 py-1 rounded-full border border-gold/40">
                      ✓ Owned
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Purchases;
