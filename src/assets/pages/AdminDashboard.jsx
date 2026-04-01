import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const email = localStorage.getItem('email');
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  ];

 

  useEffect(() => {
    if (role !== 'admin') {
      navigate('/');
    }
  }, [role, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="slideshow-container">
        <img src={slides[currentSlide]} alt={`Admin slide ${currentSlide + 1}`} className="slide-image" />
        <div className="slide-dots">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
      
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo">👑</span>
          <h2>Admin Dashboard</h2>
        </div>
        <div className="nav-user">
          <span className="user-info">{email}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-section">
          <div className="welcome-content">
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
              alt="Administrator" 
              className="welcome-image"
            />
            <div className="welcome-text">
              <h1>Welcome, Administrator</h1>
              <p>You have full system access and control</p>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <h3>Total Users</h3>
            <p className="stat-number">247</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔐</div>
            <h3>Active Roles</h3>
            <p className="stat-number">3</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <h3>System Health</h3>
            <p className="stat-number">98%</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <h3>Actions Today</h3>
            <p className="stat-number">142</p>
          </div>
        </div>

        <div className="actions-grid">
          <div className="action-card">
            <h3>User Management</h3>
            <p>Create, edit, and delete user accounts</p>
            <button className="action-btn">Manage Users</button>
          </div>
          <div className="action-card">
            <h3>Role Permissions</h3>
            <p>Configure role-based access control</p>
            <button className="action-btn">Manage Roles</button>
          </div>
          <div className="action-card">
            <h3>System Settings</h3>
            <p>Configure system-wide settings</p>
            <button className="action-btn">Settings</button>
          </div>
          <div className="action-card">
            <h3>Audit Logs</h3>
            <p>View system activity and logs</p>
            <button className="action-btn">View Logs</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;