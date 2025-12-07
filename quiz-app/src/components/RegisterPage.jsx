import "./RegisterPage.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../redux/userSlice";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isRegistered = useSelector((state) => state.user.isRegistered);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email");
      return;
    }

    dispatch(registerUser({ name, email }));

    if (isRegistered) navigate("/quiz");
    else navigate("/");
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
      
        <div className="register-left">
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="name-left">Full Name</label>
              <input
                type="text"
                id="name-left"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="Enter your name"
                className="input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email-left">Email Address</label>
              <input
                type="email"
                id="email-left"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Enter your email"
                className="input"
              />
            </div>

            {error && <div className="error">{error}</div>}

            <button type="submit" className="btn btn-primary">
              Start Quiz →
            </button>
          </form>
        </div>

      
        <div className="register-right">
          <h1>📝 Quiz Registration</h1>
          <p className="subtitle">Enter your details to start the quiz</p>

          <div className="info-box">
            <p>✨ Complete all questions to see your score</p>
            <p>🏆 Compete with others on the leaderboard</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
