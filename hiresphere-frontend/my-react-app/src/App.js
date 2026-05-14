import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import AppliedJobs from "./pages/AppliedJobs";
import Profile from "./pages/Profile";
import CreateJob from "./pages/CreateJob";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import "./App.css";

const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const user  = JSON.parse(localStorage.getItem("user"));
  if (!token || !user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/dashboard" replace />;
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"      element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard"   element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/jobs"        element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
        <Route path="/applied-jobs" element={<ProtectedRoute><AppliedJobs /></ProtectedRoute>} />
        <Route path="/profile"     element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/recruiter-dashboard" element={<ProtectedRoute allowedRole="RECRUITER"><RecruiterDashboard /></ProtectedRoute>} />
        <Route path="/create-job"  element={<ProtectedRoute allowedRole="RECRUITER"><CreateJob /></ProtectedRoute>} />
        <Route path="/users"       element={<Users />} />
        <Route path="/create-user" element={<CreateUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;