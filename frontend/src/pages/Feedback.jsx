import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const ScoreBar = ({ label, value }) => (
  <div className="mb-2">
    <div className="flex justify-between text-sm mb-1">
      <span>{label}</span>
      <span className="font-medium">{value}/10</span>
    </div>
    <div className="w-full h-2 bg-gray-100 rounded-full">
      <div className="h-2 bg-primary rounded-full" style={{ width: `${(value / 10) * 100}%` }} />
    </div>
  </div>
);

const Feedback = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);

  useEffect(() => {
    api.get(`/interview/${id}`).then(({ data }) => setInterview(data.interview));
  }, [id]);

  if (!interview) return <div className="p-10 text-center">Loading feedback...</div>;

  return (
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">{interview.role} — Feedback Report</h2>
          <span className="text-2xl font-bold text-primary">{interview.overallScore}/10</span>
        </div>

        <div className="space-y-6">
          {interview.questions.map((q, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow-sm">
              <p className="font-medium mb-2">
                Q{i + 1}. {q.question}
              </p>
              <p className="text-sm text-gray-600 mb-4 italic">"{q.answer}"</p>

              <ScoreBar label="Confidence" value={q.feedback?.confidence || 0} />
              <ScoreBar label="Communication" value={q.feedback?.communication || 0} />
              <ScoreBar label="Correctness" value={q.feedback?.correctness || 0} />

              <p className="text-sm mt-3">
                <span className="font-medium">Summary: </span>
                {q.feedback?.summary}
              </p>
              <p className="text-sm mt-1">
                <span className="font-medium">Tips: </span>
                {q.feedback?.improvementTips}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
