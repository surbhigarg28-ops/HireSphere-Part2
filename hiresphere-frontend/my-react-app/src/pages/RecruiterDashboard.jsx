import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getJobs } from "../services/api";

function RecruiterDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs().then(data => {
      const mine = Array.isArray(data) ? data.filter(j => j.recruiterId === user?.id) : [];
      setJobs(mine);
    }).catch(() => {});
  }, [user?.id]);

  return (
    <div>
      <Navbar />
      <div className="dashboard-page">
        <div className="dashboard-hero recruiter-hero">
          <h1>Welcome, {user?.name} 🏢</h1>
          <p>Manage your job postings and find the right talent</p>
          <Link to="/create-job" className="dashboard-cta">+ Post New Job</Link>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-number">{jobs.length}</div>
            <div className="stat-label">My Job Posts</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-number">0</div>
            <div className="stat-label">Applicants</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-number">0</div>
            <div className="stat-label">Hired</div>
          </div>
        </div>
        <div className="dashboard-links">
          <Link to="/create-job" className="dash-link-card">➕ Post New Job</Link>
          <Link to="/jobs" className="dash-link-card">📋 View All Jobs</Link>
          <Link to="/profile" className="dash-link-card">✏️ Update Profile</Link>
        </div>
      </div>
    </div>
  );
}

export default RecruiterDashboard;