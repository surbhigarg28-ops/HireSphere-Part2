import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getJobs, getApplications } from "../services/api";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    getJobs().then(setJobs).catch(() => {});
    getApplications().then(data => {
      const mine = data.filter ? data.filter(a => a.candidateId === user?.id) : [];
      setApplications(mine);
    }).catch(() => {});
  }, [user?.id]);

  return (
    <div>
      <Navbar />
      <div className="dashboard-page">
        <div className="dashboard-hero">
          <h1>Welcome back, {user?.name} 👋</h1>
          <p>Track your job journey from here</p>
          <Link to="/jobs" className="dashboard-cta">Browse Jobs →</Link>
        </div>
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-number">{jobs.length}</div>
            <div className="stat-label">Jobs Available</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-number">{applications.length}</div>
            <div className="stat-label">My Applications</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-number">0</div>
            <div className="stat-label">Shortlisted</div>
          </div>
        </div>
        <div className="dashboard-links">
          <Link to="/jobs" className="dash-link-card">🔍 Browse All Jobs</Link>
          <Link to="/applied-jobs" className="dash-link-card">📌 My Applications</Link>
          <Link to="/profile" className="dash-link-card">✏️ Update Profile</Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;