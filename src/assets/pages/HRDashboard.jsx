import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const HRDashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const email = localStorage.getItem('email');

  useEffect(() => {
    if (role !== 'hr') {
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
          <span className="logo">👥</span>
          <h2>HR Dashboard</h2>
        </div>
        <div className="nav-user">
          <span className="user-info">{email}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Welcome, HR Professional</h1>
          <p>Manage employee relations and HR operations</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👔</div>
            <h3>Total Employees</h3>
            <p className="stat-number">186</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📝</div>
            <h3>Pending Requests</h3>
            <p className="stat-number">23</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <h3>Open Positions</h3>
            <p className="stat-number">7</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📅</div>
            <h3>Leave Requests</h3>
            <p className="stat-number">12</p>
          </div>
        </div>

        <div className="actions-grid">
          <div className="action-card">
            <h3>Employee Records</h3>
            <p>Manage employee information and records</p>
            <button className="action-btn">View Employees</button>
          </div>
          <div className="action-card">
            <h3>Recruitment</h3>
            <p>Manage job postings and applications</p>
            <button className="action-btn">Recruitment</button>
          </div>
          <div className="action-card">
            <h3>Leave Management</h3>
            <p>Approve/deny leave requests</p>
            <button className="action-btn">Leave Requests</button>
          </div>
          <div className="action-card">
            <h3>Payroll</h3>
            <p>Manage salary and compensation</p>
            <button className="action-btn">Payroll</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;
