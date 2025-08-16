
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isPostPage =
    location.pathname === '/manage-posts' || location.pathname === '/analysis';

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">Sentiment Site</div>

      <ul className="navbar-links">
        {!isPostPage && (
          <>
            <Link to="/">Home</Link>
            <a href="#features">Features</a>
            <a href="#feedback">Feedback</a>
            <Link to="/about">About</Link>
            
          </>
        )}

        {isPostPage && (
          <>
            <Link to="/manage-posts">➕ Add Post</Link>
            <Link to="/analysis">📊 Analyze Posts</Link>
          </>
        )}
      </ul>

      {user && (
        <div className="navbar-login">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
