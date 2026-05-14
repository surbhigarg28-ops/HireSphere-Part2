import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("appliedJobs");
    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="navbar">
      <h2 className="logo">🌐 HireSphere</h2>
      <button className={`nav-toggle ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(prev => !prev)} aria-label="Toggle navigation">
        <span />
        <span />
        <span />
      </button>
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {user?.role === "CANDIDATE" && (<>
          <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
          <Link to="/jobs" onClick={closeMenu}>Browse Jobs</Link>
          <Link to="/applied-jobs" onClick={closeMenu}>My Applications</Link>
          <Link to="/profile" onClick={closeMenu}>Profile</Link>
        </>)}
        {user?.role === "RECRUITER" && (<>
          <Link to="/recruiter-dashboard" onClick={closeMenu}>Dashboard</Link>
          <Link to="/create-job" onClick={closeMenu}>Post Job</Link>
          <Link to="/jobs" onClick={closeMenu}>All Jobs</Link>
          <Link to="/profile" onClick={closeMenu}>Profile</Link>
        </>)}
        {!user && <Link to="/login" className="nav-login-btn" onClick={closeMenu}>Login</Link>}
        {user && (
          <>
            <span className="profile-name">👤 {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;