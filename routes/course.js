const { Router } = require("express");
const { userMiddleware } = require("../middleware/user");
const { purchaseModel, courseModel } = require("../db");

const courseRouter = Router();

// Buy a course (canonical purchase endpoint — duplicate-safe)
courseRouter.post("/purchase/:courseId", userMiddleware, async function (req, res) {
  try {
    const userId = req.userId;
    const { courseId } = req.params;

    const course = await courseModel.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const alreadyPurchased = await purchaseModel.findOne({ userId, courseId });
    if (alreadyPurchased) {
      return res.status(400).json({ message: "Course already purchased" });
    }

    await purchaseModel.create({ userId, courseId });
    res.json({ message: "You have successfully bought the course" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error purchasing course" });
  }
});

// Public: list all courses
courseRouter.get("/courses", async function (req, res) {
  try {
    const courses = await courseModel.find({});
    res.json({ courses });
  } catch (err) {
    res.status(500).json({ message: "Error fetching courses" });
  }
});

module.exports = { courseRouter };
