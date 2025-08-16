import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SentimentBarChart from './SentimentChart';
import LabeledComments from './LabeledComments';  
import '../styles/SentimentDashboard.css'

const SentimentDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [selectedPostId, setSelectedPostId] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        setPosts(res.data);
      } catch (err) {
        console.error('Error fetching posts:', err);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="container">
      <div className="card">
      <h2>Select Post to Analyze Sentiment</h2>
      <select
        value={selectedPostId}
        onChange={(e) => setSelectedPostId(e.target.value)}
      >
        <option value="">-- Select a Post --</option>
        {posts.map((post) => (
          <option key={post._id} value={post._id}>
            {post.title}
          </option>
        ))}
      </select>

     
      {selectedPostId && (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
    marginTop: '20px',
    flexWrap: 'wrap' 
  }}>
    <div style={{ flex: 1, minWidth: '400px' }}>
      <SentimentBarChart postId={selectedPostId} />
    </div>
    <div style={{ flex: 1, minWidth: '400px' }}>
      <LabeledComments postId={selectedPostId} />
    </div>
  </div>
)}

    </div>
    </div>
  );
};

export default SentimentDashboard;
