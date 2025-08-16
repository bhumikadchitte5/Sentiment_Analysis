import React from 'react';

const About = () => {
  const styles = {
    section: {
      padding: '60px 40px',
      textAlign: 'center',
    },
    title: {
      fontSize: '2.5rem',
      marginBottom: '30px',
      color: '#333',
    },
    content: {
      maxWidth: '800px',
      margin: '0 auto',
      fontSize: '1.1rem',
      lineHeight: '1.8',
      color: '#555',
      backgroundColor: '#f9f9f9',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
    },
  };

  return (
    <section style={styles.section} id="about">
      <h2 style={styles.title}>About Our Project</h2>
      <div style={styles.content}>
        <p>
          Our Sentiment Analysis System is built to understand how users feel by analyzing the tone and emotion in their comments and posts.
          With a powerful BERT-based backend and an intuitive interface, it provides real-time feedback on social trends, emotions, and overall sentiment.
        </p>
        <p>
          Whether you're adding a post or analyzing audience reactions, the system is designed to be accurate, responsive, and secure.
          Developed with modern tech like React, Flask, MongoDB, and state-of-the-art NLP models, it's a powerful tool for any platform aiming to track and enhance user engagement.
        </p>
      </div>
    </section>
  );
};

export default About;
