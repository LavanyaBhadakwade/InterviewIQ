const express = require("express");
const {
  startInterview,
  submitAnswer,
  getInterviews,
  getInterviewById,
} = require("../controllers/interviewController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/start", protect, startInterview);
router.post("/:id/answer", protect, submitAnswer);
router.get("/", protect, getInterviews);
router.get("/:id", protect, getInterviewById);

module.exports = router;
