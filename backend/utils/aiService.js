const axios = require("axios");

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

const callOpenRouter = async (messages) => {
  const response = await axios.post(
    OPENROUTER_URL,
    {
      model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
      messages,
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data.choices[0].message.content;
};

// Generates personalized interview questions from resume text + target role
const generateQuestions = async (resumeText, role, difficulty) => {
  const prompt = `You are an expert technical interviewer. Based on the resume below and the target role "${role}" at "${difficulty}" difficulty, generate exactly 5 interview questions tailored to the candidate's actual skills and experience. Mix technical and behavioral questions.

Resume:
"""${resumeText.slice(0, 6000)}"""

Return ONLY a valid JSON array of strings, no markdown, no explanation. Example:
["Question 1", "Question 2", "Question 3", "Question 4", "Question 5"]`;

  const raw = await callOpenRouter([{ role: "user", content: prompt }]);
  const cleaned = raw.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    // Fallback: split by lines if the model didn't return clean JSON
    return cleaned
      .split("\n")
      .map((l) => l.replace(/^\d+[\.\)]\s*/, "").trim())
      .filter(Boolean)
      .slice(0, 5);
  }
};

// Evaluates a candidate's spoken/written answer
const evaluateAnswer = async (question, answer, role) => {
  const prompt = `You are an expert interview coach evaluating a candidate for the role "${role}".

Question: "${question}"
Candidate's Answer: "${answer}"

Score the answer from 0-10 on: confidence, communication, correctness.
Then give a 2-3 sentence summary of the answer's quality, and 2-3 sentence actionable improvement tips.

Return ONLY valid JSON in this exact shape, no markdown:
{
  "confidence": number,
  "communication": number,
  "correctness": number,
  "summary": "string",
  "improvementTips": "string"
}`;

  const raw = await callOpenRouter([{ role: "user", content: prompt }]);
  const cleaned = raw.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    return {
      confidence: 5,
      communication: 5,
      correctness: 5,
      summary: "Could not parse AI evaluation. Please retry.",
      improvementTips: "N/A",
    };
  }
};

module.exports = { generateQuestions, evaluateAnswer };
