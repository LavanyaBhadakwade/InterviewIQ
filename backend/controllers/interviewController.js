const Interview = require("../models/Interview");
const { generateQuestions, evaluateAnswer } = require("../utils/aiService");

// POST /api/interview/start  { role, difficulty }
const startInterview = async (req, res) => {
  try {
    const { role, difficulty } = req.body;

    if (!req.user.resumeText) {
      return res.status(400).json({ success: false, message: "Please upload your resume first" });
    }
    if (!role) {
      return res.status(400).json({ success: false, message: "Target role is required" });
    }

    const questionList = await generateQuestions(req.user.resumeText, role, difficulty || "Medium");

    const interview = await Interview.create({
      user: req.user._id,
      role,
      difficulty: difficulty || "Medium",
      questions: questionList.map((q) => ({ question: q, answer: "", feedback: {} })),
    });

    res.status(201).json({ success: true, interview });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to start interview" });
  }
};

// POST /api/interview/:id/answer  { questionIndex, answer }
const submitAnswer = async (req, res) => {
  try {
    const { id } = req.params;
    const { questionIndex, answer } = req.body;

    const interview = await Interview.findOne({ _id: id, user: req.user._id });
    if (!interview) {
      return res.status(404).json({ success: false, message: "Interview not found" });
    }
    if (!interview.questions[questionIndex]) {
      return res.status(400).json({ success: false, message: "Invalid question index" });
    }

    const feedback = await evaluateAnswer(
      interview.questions[questionIndex].question,
      answer,
      interview.role
    );

    interview.questions[questionIndex].answer = answer;
    interview.questions[questionIndex].feedback = feedback;

    const answered = interview.questions.filter((q) => q.answer);
    if (answered.length === interview.questions.length) {
      interview.status = "completed";
      const total = answered.reduce(
        (sum, q) =>
          sum + ((q.feedback.confidence || 0) + (q.feedback.communication || 0) + (q.feedback.correctness || 0)) / 3,
        0
      );
      interview.overallScore = Math.round((total / answered.length) * 10) / 10;
    }

    await interview.save();
    res.status(200).json({ success: true, interview });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to evaluate answer" });
  }
};

// GET /api/interview  -> all interviews for logged-in user
const getInterviews = async (req, res) => {
  const interviews = await Interview.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, interviews });
};

// GET /api/interview/:id
const getInterviewById = async (req, res) => {
  const interview = await Interview.findOne({ _id: req.params.id, user: req.user._id });
  if (!interview) {
    return res.status(404).json({ success: false, message: "Interview not found" });
  }
  res.status(200).json({ success: true, interview });
};

module.exports = { startInterview, submitAnswer, getInterviews, getInterviewById };
