import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './Loginpage.css';

function Login() {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    "https://images.unsplash.com/photo-1551437671679-7e89b7f1b977?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://plus.unsplash.com/premium_photo-1661302846246-e8faef18255d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1661302846246-e8faef18255d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleTabClick = (selectedRole) => {
    setRole(selectedRole);
    setActiveTab(selectedRole);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!role || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    // Predefined credentials
    const credentials = {
      admin: { email: "admin@rbac.com", password: "admin123" },
      manager: { email: "manager@rbac.com", password: "manager123" },
      hr: { email: "hr@rbac.com", password: "hr123" }
    };

    // Validate credentials
    const validCredentials = credentials[role];
    if (!validCredentials || email !== validCredentials.email || password !== validCredentials.password) {
      alert(`Invalid credentials for ${role}!\n\nEmail: ${validCredentials.email}\nPassword: ${validCredentials.password}`);
      return;
    }

    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      localStorage.setItem("role", role);
      localStorage.setItem("email", email);
      
      // Redirect based on role
      switch(role) {
        case 'admin':
          navigate("/dashboard");
          break;
        case 'manager':
          navigate("/manager-dashboard");
          break;
        case 'hr':
          navigate("/hr-dashboard");
          break;
        default:
          navigate("/");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className={`login-container ${activeTab === 'admin' ? 'admin-slideshow' : ''}`}>
      <div className="role-tabs">
        <button 
          className={`role-tab ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => handleTabClick('admin')}
        >
          👑 Admin
        </button>
        <button 
          className={`role-tab ${activeTab === 'manager' ? 'active' : ''}`}
          onClick={() => handleTabClick('manager')}
          
        >
          👔 Manager
        </button>
        <button 
          className={`role-tab ${activeTab === 'hr' ? 'active' : ''}`}
          onClick={() => handleTabClick('hr')}
        >
          👥 HR
        </button>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="login-image">
            <img 
              src="https://esy.co.in/wp-content/uploads/2019/02/Login.jpg" 
              alt="Login" 
              className="header-image"
            />
          </div>
          <div className="logo">
            <div className="logo-icon">🔐</div>
            <h1>
              {activeTab === 'admin' && 'Admin Login'}
              {activeTab === 'manager' && 'Manager Login'}
              {activeTab === 'hr' && 'HR Login'}
              {!activeTab && 'RBAC Portal'}
            </h1>
          </div>
          <p>
            {activeTab === 'admin' && 'Sign in to access admin dashboard'}
            {activeTab === 'manager' && 'Sign in to access manager dashboard'}
            {activeTab === 'hr' && 'Sign in to access HR dashboard'}
            {!activeTab && 'Select your role to continue'}
          </p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                activeTab === 'admin' ? 'admin@rbac.com' :
                activeTab === 'manager' ? 'manager@rbac.com' :
                activeTab === 'hr' ? 'hr@rbac.com' :
                'Enter your email'
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                activeTab === 'admin' ? 'admin123' :
                activeTab === 'manager' ? 'manager123' :
                activeTab === 'hr' ? 'hr123' :
                'Enter your password'
              }
              required
            />
          </div>

          <div className="form-options">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#" className="forgot-password">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading-spinner"></span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="login-footer">
          <div className="social-login">
            <p>Or continue with</p>
            <div className="social-icons">
              <button type="button" className="social-btn google">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </button>
              <button type="button" className="social-btn github">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </button>
              <button type="button" className="social-btn microsoft">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.4 11.4H2.6V2.6h8.8v8.8zm-1.4-7.4H4v6h6V4zm1.4 17.4H2.6v-8.8h8.8v8.8zm-1.4-7.4H4v6h6v-6zm10.4-2.6h-8.8V2.6h8.8v8.8zm-1.4-7.4h-6v6h6V4zm1.4 17.4h-8.8v-8.8h8.8v8.8zm-1.4-7.4h-6v6h6v-6z"/>
                </svg>
              </button>
            </div>
          </div>
          <p>
            Don't have an account? 
            <a href="#" className="signup-link">Contact Admin</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
