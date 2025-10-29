import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import axios from 'axios'; // 
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

export function App() {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [showDashboard, setShowDashboard] = useState(false);

  // Kiểm tra nếu người dùng đã đăng nhập trước đó (ví dụ: token trong localStorage)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setShowDashboard(true);
      setShowLogin(false);
      setShowRegister(false);
    }
  }, []);

  function GoToRegister() {
    setShowLogin(false);
    setShowRegister(true);
    setShowDashboard(false);
  }

  function GoToLogin() {
    setShowLogin(true);
    setShowRegister(false);
    setShowDashboard(false);
  }

  function GoToDashboard() {
    setShowDashboard(true);
    setShowLogin(false);
    setShowRegister(false);
  }

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gray-100">
      {showLogin && <Login goToReg={GoToRegister} goToDash={GoToDashboard} />}
      {showRegister && <Register goToLog={GoToLogin} />}
      {showDashboard && <Dashboard />}
    </div>
  );
}
