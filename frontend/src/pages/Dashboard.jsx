import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const Dashboard = () => {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    api.get("/interview").then(({ data }) => setInterviews(data.interviews));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Your Interviews</h2>
          <Link
            to="/upload-resume"
            className="px-4 py-2 bg-primary text-white rounded-lg text-sm hover:bg-indigo-700"
          >
            + Start New Interview
          </Link>
        </div>

        {interviews.length === 0 ? (
          <p className="text-gray-500">No interviews yet. Upload a resume to get started.</p>
        ) : (
          <div className="grid gap-4">
            {interviews.map((iv) => (
              <Link
                key={iv._id}
                to={`/feedback/${iv._id}`}
                className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition flex justify-between"
              >
                <div>
                  <p className="font-medium">{iv.role}</p>
                  <p className="text-sm text-gray-500">
                    {iv.difficulty} • {iv.status}
                  </p>
                </div>
                <span className="font-semibold text-primary">{iv.overallScore || "-"}/10</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
