import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
      alert("Google login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center w-full max-w-sm">
        <h1 className="text-2xl font-bold text-primary mb-2">InterviewIQ</h1>
        <p className="text-gray-500 mb-8">AI-powered interview preparation</p>
        <button
          onClick={handleLogin}
          className="w-full py-2.5 rounded-lg bg-primary text-white font-medium hover:bg-indigo-700 transition"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
