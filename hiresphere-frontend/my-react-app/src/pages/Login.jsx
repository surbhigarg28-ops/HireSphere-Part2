import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => { setLoginData({ ...loginData, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await loginUser(loginData);
      if (res.error) { setError(res.error); setLoading(false); return; }
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify({ id: res.id, name: res.name, email: res.email, role: res.role }));
      if (!res.profileComplete) navigate("/profile?firstTime=true");
      else if (res.role === "RECRUITER") navigate("/recruiter-dashboard");
      else navigate("/dashboard");
    } catch { setError("Server error. Try again."); }
    finally { setLoading(false); }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🌐</div>
        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login to continue your journey</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <span className="input-icon">📧</span>
            <input type="email" name="email" placeholder="Email Address" value={loginData.email} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input type="password" name="password" placeholder="Password" value={loginData.password} onChange={handleChange} required />
          </div>
          {error && <p className="error-msg">⚠️ {error}</p>}
          <button type="submit" className="login-submit-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login →"}
          </button>
        </form>
        <div className="divider"><span>OR</span></div>
        <button className="google-btn">
          <img src="https://cdn-icons-png.flaticon.com/512/281/281764.png" alt="google" />
          Continue with Google
        </button>
        <p className="signup-link">Don't have an account? <Link to="/">Sign up</Link></p>
      </div>
    </div>
  );
}

export default Login;