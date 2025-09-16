import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MainApp from './pages/MainApp';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  const handleLogin = () => {
    setCurrentPage('app');
  };

  const handleLogout = () => {
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={setCurrentPage} />;
      case 'register':
        return <RegisterPage onRegister={handleLogin} onNavigate={setCurrentPage} />;
      case 'app':
        return <MainApp onLogout={handleLogout} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <AuthProvider>
      <SocketProvider>
        <div className="App">
          {renderPage()}
        </div>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;