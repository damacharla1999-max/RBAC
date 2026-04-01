import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const ManagerDashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const email = localStorage.getItem('email');

  useEffect(() => {
    if (role !== 'manager') {
      navigate('/');
    }
  }, [role, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo">👔</span>
          <h2>Manager Dashboard</h2>
        </div>
        <div className="nav-user">
          <span className="user-info">{email}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome, Manager</h1>
          <p>Manage your team and projects efficiently</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <h3>Team Members</h3>
            <p className="stat-number">12</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <h3>Active Projects</h3>
            <p className="stat-number">8</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <h3>Tasks Completed</h3>
            <p className="stat-number">67</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <h3>Team Performance</h3>
            <p className="stat-number">92%</p>
          </div>
        </div>

        <div className="actions-grid">
          <div className="action-card">
            <h3>Team Management</h3>
            <p>View and manage team members</p>
            <button className="action-btn">View Team</button>
          </div>
          <div className="action-card">
            <h3>Project Overview</h3>
            <p>Track project progress and milestones</p>
            <button className="action-btn">Projects</button>
          </div>
          <div className="action-card">
            <h3>Performance Reports</h3>
            <p>Generate team performance reports</p>
            <button className="action-btn">Reports</button>
          </div>
          <div className="action-card">
            <h3>Task Assignment</h3>
            <p>Assign tasks to team members</p>
            <button className="action-btn">Assign Tasks</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
