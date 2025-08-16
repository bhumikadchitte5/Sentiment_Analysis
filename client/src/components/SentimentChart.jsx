
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, LabelList, ResponsiveContainer
} from 'recharts';

const SentimentBarChart = ({ postId }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchAndAnalyze = async () => {
      if (!postId) return;

      try {
        const commentsRes = await axios.get(`http://localhost:5000/api/comments/${postId}`);
        const sentimentRes = await axios.post('http://localhost:5001/analyze-comments', {
          comments: commentsRes.data,
        });

        setData([
          { name: 'Positive', value: sentimentRes.data.positive, fill: '#28a745' }, // green
          { name: 'Negative', value: sentimentRes.data.negative, fill: '#dc3545' }, // red
          { name: 'Neutral', value: sentimentRes.data.neutral, fill: '#007bff' },   // blue
        ]);
      } catch (error) {
        console.error('Error fetching or analyzing sentiment:', error);
      }
    };

    fetchAndAnalyze();
  }, [postId]);

  return (
    <div style={{
      background: '#f9f9f9',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      marginBottom: '20px',
      width: '100%',
      maxWidth: '500px'
    }}>
      <h3>Sentiment Chart</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="value">
            <LabelList dataKey="value" position="top" />
            {data.map((entry, index) => (
              <cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SentimentBarChart;



