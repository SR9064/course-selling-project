require("dotenv").config();
console.log("Mongo URL:", process.env.MONGO_URL);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter } = require("./routes/admin");

const app = express();

// ✅ FIXED CORS — allows frontend (React at port 5173)
app.use(
  cors({
        origin: ["http://localhost:5173", "https://course-selling-webapp.netlify.app/"],
    credentials: true, // allow cookies / tokens
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Optional static + views setup (ok to keep)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// ✅ Routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/course", courseRouter);


// ✅ Simple test route
app.get("/", (req, res) => {
  res.render("index", { title: "Course Selling App" });
});

// ✅ Connect to MongoDB + start server
async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}

main();
