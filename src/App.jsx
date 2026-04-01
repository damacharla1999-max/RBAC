import { Routes, Route } from 'react-router-dom'
import Login from './assets/pages/Loginpage.jsx'
import AdminDashboard from './assets/pages/AdminDashboard.jsx'
import ManagerDashboard from './assets/pages/ManagerDashboard.jsx'
import HRDashboard from './assets/pages/HRDashboard.jsx'
import './App.css'



function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<AdminDashboard />} />
      <Route path="/manager-dashboard" element={<ManagerDashboard />} />
      <Route path="/hr-dashboard" element={<HRDashboard />} />
    </Routes>
  )
}

export default App
