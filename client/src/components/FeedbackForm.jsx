import React, { useState } from 'react';
import '../styles/Feedback.css';

const FeedbackForm = ({ user }) => {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/api/feedback/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: user.name, rating, message })
    });

    const data = await res.json();
    setMsg(data.message);
    setRating(0);
    setMessage('');
  };

  return (
    <form className="feedback-form" onSubmit={handleSubmit}>
      <h3>Leave Your Feedback</h3>
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} onClick={() => setRating(i + 1)} className={i < rating ? 'filled' : ''}>★</span>
        ))}
      </div>
      <textarea
        placeholder="Write your feedback..."
        value={message}
        onChange={e => setMessage(e.target.value)}
        required
      />
      <div><button type="submit">Submit</button>
      </div>
      {msg && <p className="success">{msg}</p>}
    </form>
  );
};

export default FeedbackForm;
