const { Router } = require("express");
const { userModel, purchaseModel, courseModel } = require("../db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { JWT_USER_PASSWORD } = require("../config");
const { userMiddleware } = require("../middleware/user");

const userRouter = Router();

/* USER SIGNUP */
userRouter.post("/signup", async function (req, res) {
  try {
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
    });

    res.json({ message: "Signup succeeded" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Signup failed" });
  }
});

/* USER SIGNIN */
userRouter.post("/signin", async function (req, res) {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(403).json({ message: "Incorrect credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(403).json({ message: "Incorrect credentials" });
    }

    const token = jwt.sign({ id: user._id }, JWT_USER_PASSWORD, {
      expiresIn: "7d",
    });

    res.json({
      token,
      user: {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ message: "Signin failed" });
  }
});

/* GET ALL COURSES (public) */
userRouter.get("/courses", async function (req, res) {
  try {
    const courses = await courseModel.find({});
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ message: "Error fetching courses" });
  }
});

/* GET PURCHASED COURSES - now returns merged data */
userRouter.get("/purchases", userMiddleware, async function (req, res) {
  const userId = req.userId;

  try {
    const purchases = await purchaseModel.find({ userId });
    const purchasedCourseIds = purchases.map((p) => p.courseId);

    const coursesData = await courseModel.find({
      _id: { $in: purchasedCourseIds },
    });

    // merge: attach the course object directly onto each purchase
    const merged = purchases.map((purchase) => {
      const course = coursesData.find(
        (c) => c._id.toString() === purchase.courseId.toString()
      );
      return {
        _id: purchase._id,
        courseId: purchase.courseId,
        course, // <- frontend can now safely read purchase.course.title etc.
      };
    });

    res.json({ purchases: merged });
  } catch (error) {
    console.error("Purchases fetch error:", error);
    res.status(500).json({ message: "Failed to fetch purchased courses" });
  }
});

/* UPDATE PROFILE */
userRouter.put("/update", userMiddleware, async function (req, res) {
  try {
    const userId = req.userId;
    const { firstName, lastName, password } = req.body;

    const updateData = { firstName, lastName };
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    await userModel.findByIdAndUpdate(userId, updateData);
    res.json({ message: "Profile updated successfully" });
  } catch (error) {
    console.error("Profile update error:", error);
    res.status(500).json({ message: "Failed to update profile" });
  }
});

module.exports = { userRouter };
