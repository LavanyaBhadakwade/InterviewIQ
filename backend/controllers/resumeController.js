const fs = require("fs");
const { extractTextFromPDF } = require("../utils/pdfParser");
const User = require("../models/User");

// POST /api/resume/upload  (multipart/form-data, field name: "resume")
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const text = await extractTextFromPDF(req.file.path);

    req.user.resumeText = text;
    req.user.resumeFileName = req.file.originalname;
    await req.user.save();

    // Clean up the temp file after parsing
    fs.unlink(req.file.path, () => {});

    res.status(200).json({
      success: true,
      message: "Resume parsed successfully",
      preview: text.slice(0, 500),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to parse resume" });
  }
};

module.exports = { uploadResume };
