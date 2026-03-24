import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import LogAction from './pages/LogAction';
import Leaderboard from './pages/Leaderboard';
import Rewards from './pages/Rewards';
import Settings from './pages/Settings';
import HelpCenter from './pages/HelpCenter';

const AppContent = () => {
  const { user, animatedBg } = useAuth();
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className={`flex min-h-screen ${(!isAuthPage && animatedBg) ? 'eco-animated-bg' : 'bg-sky-50/50'}`}>
      {!isAuthPage && user && <Sidebar />}
      <main className="flex-1">
        {!isAuthPage && user && <Header />}
        <div className={(!isAuthPage && user) ? 'pt-24' : ''}>
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
            <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
            <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/log-action" element={user ? <LogAction /> : <Navigate to="/login" />} />
            <Route path="/leaderboard" element={user ? <Leaderboard /> : <Navigate to="/login" />} />
            <Route path="/rewards" element={user ? <Rewards /> : <Navigate to="/login" />} />
            <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
            <Route path="/help" element={user ? <HelpCenter /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
