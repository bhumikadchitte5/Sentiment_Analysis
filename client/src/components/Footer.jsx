import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Sentiment Site. All rights reserved.</p>
      {/* Optional Extras */}
      <div className="footer-extras">
        <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>
        <span>|</span>
        <a href="mailto:support@sentimentsite.com">Contact Us</a>
      </div>
    </footer>
  );
};

export default Footer;
