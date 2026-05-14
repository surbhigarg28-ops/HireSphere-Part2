import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function SignupForm() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", email: "", password: "", role: "CANDIDATE" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => { setUser({ ...user, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await registerUser(user);
      if (res.error) { setError(res.error); setLoading(false); return; }
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify({ id: res.id, name: res.name, email: res.email, role: res.role }));
      navigate("/profile?firstTime=true");
    } catch { setError("Server error. Try again."); }
    finally { setLoading(false); }
  };

  return (
    <div className="signup-card">
      <h3 className="signup-title">Create Account</h3>
      <p className="signup-subtitle">Join us and start your career journey</p>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <span className="input-icon">👤</span>
          <input type="text" name="name" placeholder="Full Name" value={user.name} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <span className="input-icon">📧</span>
          <input type="email" name="email" placeholder="Email Address" value={user.email} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <span className="input-icon">🔒</span>
          <input type="password" name="password" placeholder="Password" value={user.password} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <select name="role" value={user.role} onChange={handleChange}>
            <option value="CANDIDATE">👨‍💼 Candidate</option>
            <option value="RECRUITER">🏢 Recruiter</option>
          </select>
        </div>
        {error && <p className="error-msg">⚠️ {error}</p>}
        <button type="submit" className="signup-btn" disabled={loading}>
          {loading ? "Creating..." : "Sign Up 🚀"}
        </button>
      </form>
      <div className="divider"><span>OR</span></div>
      <button className="google-btn">
        <img src="https://cdn-icons-png.flaticon.com/512/281/281764.png" alt="google" />
        Continue with Google
      </button>
    </div>
  );
}

export default SignupForm;