import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PostAndCommentManager from './components/Post';
import SentimentDashboard from './components/SentimentDashboard';
import EmotionAnalyzer from './components/EmotionAnalyzer';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import About from './pages/About'
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      {user && <Navbar user={user} onLogout={handleLogout} />}
      <Routes>
        <Route path="/" element={user ? <HomePage user={user} /> : <Navigate to="/login" />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/signup" element={<Signup onSignup={setUser} />} />
        <Route
          path="/manage-posts"
          element={user ? <PostAndCommentManager user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/analysis"
          element={user ? <SentimentDashboard user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/emotion-analyzer"
          element={user ? <EmotionAnalyzer user={user} /> : <Navigate to="/login" />}
        />
        <Route path="/about" element={user ? <About /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
