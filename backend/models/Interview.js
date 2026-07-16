const mongoose = require("mongoose");

const qaSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, default: "" },
    feedback: {
      confidence: { type: Number, min: 0, max: 10 },
      communication: { type: Number, min: 0, max: 10 },
      correctness: { type: Number, min: 0, max: 10 },
      summary: { type: String, default: "" },
      improvementTips: { type: String, default: "" },
    },
  },
  { _id: false }
);

const interviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    role: { type: String, required: true }, // e.g. "Frontend Developer"
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
    questions: [qaSchema],
    overallScore: { type: Number, default: 0 },
    status: { type: String, enum: ["in-progress", "completed"], default: "in-progress" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);
