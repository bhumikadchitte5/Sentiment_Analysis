
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const getColor = (label) => {
  if (label === 'positive') return 'green';
  if (label === 'negative') return 'red';
  return 'blue';
};

const LabeledComments = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [labels, setLabels] = useState([]);

  useEffect(() => {
    const fetchAndAnalyze = async () => {
      if (!postId) return;

      try {
        const res = await axios.get(`http://localhost:5000/api/comments/${postId}`);
        const commentList = res.data;

        const sentimentRes = await axios.post('http://localhost:5001/analyze-comments', {
          comments: commentList,
        });

        setComments(commentList);
        setLabels(sentimentRes.data.labels);
      } catch (error) {
        console.error('Error in LabeledComments:', error);
      }
    };

    fetchAndAnalyze();
  }, [postId]);

  return (
    <div style={{
      background: '#fff',
      padding: '20px',
      borderRadius: '12px',
      maxHeight: '400px',
      overflowY: 'auto',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3>Comments with Sentiment</h3>
      {comments.length === 0 ? (
        <p>No comments available.</p>
      ) : (
        comments.map((comment, index) => (
          <div key={index} style={{
            borderLeft: `6px solid ${getColor(labels[index])}`,
            padding: '10px',
            marginBottom: '10px',
            backgroundColor: '#f4f4f4',
            borderRadius: '8px'
          }}>
            <p style={{ margin: 0 }}>{comment}</p>
            <small style={{ color: getColor(labels[index]), fontWeight: 'bold' }}>
              {labels[index]?.toUpperCase()}
            </small>
          </div>
        ))
      )}
    </div>
  );
};

export default LabeledComments;
