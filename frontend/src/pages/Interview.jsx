import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const Interview = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/interview/${id}`).then(({ data }) => {
      setInterview(data.interview);
      const firstUnanswered = data.interview.questions.findIndex((q) => !q.answer);
      setCurrentIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    });
  }, [id]);

  const handleSubmit = async () => {
    if (!answer.trim()) return;
    setSubmitting(true);
    try {
      const { data } = await api.post(`/interview/${id}/answer`, {
        questionIndex: currentIndex,
        answer,
      });
      setInterview(data.interview);
      setAnswer("");

      if (data.interview.status === "completed") {
        navigate(`/feedback/${id}`);
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit answer");
    } finally {
      setSubmitting(false);
    }
  };

  if (!interview) return <div className="p-10 text-center">Loading interview...</div>;

  const question = interview.questions[currentIndex];

  return (
    <div>
      <Navbar />
      <div className="max-w-2xl mx-auto p-6">
        <p className="text-sm text-gray-500 mb-2">
          Question {currentIndex + 1} of {interview.questions.length} • {interview.role}
        </p>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-medium text-lg mb-4">{question.question}</h3>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={6}
            placeholder="Type your answer here..."
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="mt-4 px-5 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {submitting ? "Evaluating..." : "Submit Answer"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Interview;
