import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { createProfile } from "../services/api";

function Profile() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isFirstTime = searchParams.get("firstTime") === "true";
  const user = JSON.parse(localStorage.getItem("user"));
  const [profile, setProfile] = useState({ education: "", experience: "", skills: "" });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!profile.education || !profile.skills) { alert("Please fill Education and Skills."); return; }
    setLoading(true);
    try {
      await createProfile({
        userId: user.id,
        education: profile.education,
        experience: Number(profile.experience) || 0,
        skills: profile.skills.split(",").map(s => s.trim()).filter(Boolean),
      });
      setSaved(true);
      setTimeout(() => {
        if (user.role === "RECRUITER") navigate("/recruiter-dashboard");
        else navigate("/dashboard");
      }, 1200);
    } catch { alert("Error saving profile"); }
    finally { setLoading(false); }
  };

  const handleSkip = () => {
    if (user.role === "RECRUITER") navigate("/recruiter-dashboard");
    else navigate("/dashboard");
  };

  return (
    <div className="profile-page">
      <Navbar />
      <div className="profile-container">
        {isFirstTime ? (
          <div className="welcome-banner">
            <div className="welcome-icon">🎉</div>
            <h2>Welcome, {user?.name}!</h2>
            <p>Complete your profile to get matched with the best jobs. You can skip and do it later.</p>
          </div>
        ) : (
          <h2 className="profile-heading">✏️ Update Profile</h2>
        )}

        {saved && <div className="success-msg">✅ Profile saved! Redirecting...</div>}

        <div className="profile-form">
          <label>🎓 Education</label>
          <input name="education" placeholder="e.g. B.Tech Computer Science" onChange={handleChange} value={profile.education} />
          <label>💼 Experience (years)</label>
          <input name="experience" type="number" placeholder="e.g. 2" onChange={handleChange} value={profile.experience} />
          <label>🛠️ Skills</label>
          <input name="skills" placeholder="e.g. Java, React, MongoDB" onChange={handleChange} value={profile.skills} />
          <div className="profile-actions">
            <button className="save-btn" onClick={handleSave} disabled={loading}>
              {loading ? "Saving..." : "💾 Save Profile"}
            </button>
            <button className="skip-btn" onClick={handleSkip}>Skip for now →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;