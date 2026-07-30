const { Router } = require("express");
const adminRouter = Router();
const { adminModel, courseModel } = require("../db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { JWT_ADMIN_PASSWORD, ADMIN_SIGNUP_SECRET } = require("../config");
const { adminMiddleware, superAdminMiddleware } = require("../middleware/admin");


/* ===========================
   SUPER ADMIN SIGNUP — requires invite secret
=========================== */
adminRouter.post("/signup", async function (req, res) {
  try {
    const { email, password, firstName, lastName, inviteCode } = req.body;

    if (inviteCode !== ADMIN_SIGNUP_SECRET) {
      return res.status(403).json({ message: "Invalid invite code" });
    }

    const existingAdmin = await adminModel.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await adminModel.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: "superadmin",
    });

    res.json({ message: "Signup succeeded", adminId: admin._id });
  } catch (error) {
    console.error("Error in admin signup:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


/* ===========================
   ADMIN LOGIN (superadmin + staff)
=========================== */
adminRouter.post("/login", async function (req, res) {
  try {
    const { email, password } = req.body;

    const admin = await adminModel.findOne({ email });
    if (!admin) {
      return res.status(403).json({ message: "Admin not found" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(403).json({ message: "Incorrect credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      JWT_ADMIN_PASSWORD,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Admin login successful",
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        firstName: admin.firstName,
        lastName: admin.lastName,
        role: admin.role,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});


/* ===========================
   STAFF MANAGEMENT — superadmin only
=========================== */

// Create a staff account
adminRouter.post("/staff/create", superAdminMiddleware, async function (req, res) {
  try {
    const { email, password, firstName, lastName } = req.body;

    const existing = await adminModel.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "An account with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const staff = await adminModel.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: "staff",
      createdBy: req.userId,
    });

    res.json({
      message: "Staff account created successfully",
      staff: {
        id: staff._id,
        email: staff.email,
        firstName: staff.firstName,
        lastName: staff.lastName,
      },
    });
  } catch (error) {
    console.error("Error creating staff:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// List all staff created by this superadmin
adminRouter.get("/staff", superAdminMiddleware, async function (req, res) {
  try {
    const staffList = await adminModel
      .find({ role: "staff", createdBy: req.userId })
      .select("-password");

    res.json({ staff: staffList });
  } catch (error) {
    console.error("Error fetching staff:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Remove a staff account
adminRouter.delete("/staff/:staffId", superAdminMiddleware, async function (req, res) {
  try {
    const { staffId } = req.params;

    const deleted = await adminModel.findOneAndDelete({
      _id: staffId,
      role: "staff",
      createdBy: req.userId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Staff account not found or unauthorized" });
    }

    res.json({ message: "Staff account removed successfully" });
  } catch (error) {
    console.error("Error deleting staff:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});


/* ===========================
   COURSE MANAGEMENT — any admin (superadmin or staff)
=========================== */

adminRouter.post("/course", adminMiddleware, async function (req, res) {
  try {
    const adminId = req.userId;
    const { title, description, imageUrl, videoUrl, price } = req.body;

    const course = await courseModel.create({
      title,
      description,
      imageUrl,
      videoUrl,
      price,
      creatorId: adminId,
    });

    res.json({ message: "Course created successfully", courseId: course._id });
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

adminRouter.put("/course/:courseId", adminMiddleware, async function (req, res) {
  try {
    const adminId = req.userId;
    const { courseId } = req.params;
    const { title, description, imageUrl, videoUrl, price } = req.body;

    const updatedCourse = await courseModel.findOneAndUpdate(
      { _id: courseId, creatorId: adminId },
      { title, description, imageUrl, videoUrl, price },
      { new: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ message: "Course not found or unauthorized" });
    }

    res.json({ message: "Course updated successfully", updatedCourse });
  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

adminRouter.get("/course/bulk", adminMiddleware, async function (req, res) {
  try {
    const adminId = req.userId;
    const courses = await courseModel.find({ creatorId: adminId });

    res.json({ message: "Courses fetched successfully", courses });
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

adminRouter.get("/course/:courseId", adminMiddleware, async function (req, res) {
  try {
    const adminId = req.userId;
    const { courseId } = req.params;

    const course = await courseModel.findOne({ _id: courseId, creatorId: adminId });
    if (!course) {
      return res.status(404).json({ message: "Course not found or unauthorized" });
    }

    res.json({ course });
  } catch (error) {
    console.error("Error fetching course:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

adminRouter.delete("/course/:courseId", adminMiddleware, async function (req, res) {
  try {
    const adminId = req.userId;
    const { courseId } = req.params;

    const deleted = await courseModel.findOneAndDelete({
      _id: courseId,
      creatorId: adminId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Course not found or unauthorized" });
    }

    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error("Error deleting course:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = { adminRouter };
