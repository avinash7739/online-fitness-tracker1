
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { BMI } from './pages/BMI';
import { Workouts } from './pages/Workouts';
import { Reference } from './pages/Reference';
import { About } from './pages/About';
import { ServerPage } from './pages/ServerPage';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile>({
    name: '',
    weight: 75,
    height: 180,
    isLoggedIn: false
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('fitfocus_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (name: string) => {
    const newUser = { ...user, name, isLoggedIn: true };
    setUser(newUser);
    localStorage.setItem('fitfocus_user', JSON.stringify(newUser));
  };

  return (
    <Router>
      <Layout user={user}>
        <Routes>
          <Route 
            path="/login" 
            element={user.isLoggedIn ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} 
          />
          
          <Route 
            path="/" 
            element={user.isLoggedIn ? <Navigate to="/workouts" /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/bmi" 
            element={user.isLoggedIn ? <BMI /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/workouts" 
            element={user.isLoggedIn ? <Workouts /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/reference" 
            element={user.isLoggedIn ? <Reference /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/about" 
            element={user.isLoggedIn ? <About /> : <Navigate to="/login" />} 
          />

          <Route 
            path="/server" 
            element={user.isLoggedIn ? <ServerPage /> : <Navigate to="/login" />} 
          />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
