import React from 'react';
import '../styles/Features.css';
import { FaBrain, FaCommentDots, FaLock, FaGlobe, FaChartBar, FaEdit } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaCommentDots />,
      title: 'Real-time Sentiment Analysis',
      desc: 'Analyze user sentiment as soon as they post or comment.',
    },
    {
      icon: <FaBrain />,
      title: 'BERT-based Emotion Detection',
      desc: 'Utilizes state-of-the-art NLP models for emotion classification.',
    },
    {
      icon: <FaEdit />,
      title: 'Post & Comment Management',
      desc: 'Easily add and view posts and user comments.',
    },
    {
      icon: <FaChartBar />,
      title: 'Visual Sentiment Dashboard',
      desc: 'Interactive bar charts displaying comment sentiment.',
    },
    {
      icon: <FaLock />,
      title: 'Secure Login/Signup',
      desc: 'Login/signup with proper validation and MongoDB storage.',
    },
   
  ];

  return (
    <section className="features-section" id="features">
      <h2 className="features-title">Key Features</h2>
      <div className="features-grid">
        {features.map((f, i) => (
          <div className="feature-card" key={i}>
            <div className="feature-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
