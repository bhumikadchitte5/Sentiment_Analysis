// import React, { useState } from 'react';
// import axios from 'axios';

// const EmotionAnalyzer = () => {
//   const [text, setText] = useState('');
//   const [result, setResult] = useState(null);

//   const handleAnalyze = async () => {
//     try {
//       const response = await axios.post('http://localhost:5001/emotion-analysis', { text });
//       setResult(response.data);
//     } catch (error) {
//       console.error('Error analyzing emotion:', error);
//     }
//   };

//   return (
//     <div className="p-6 max-w-md mx-auto bg-white rounded-2xl shadow-md space-y-4">
//       <h2 className="text-xl font-bold text-center">Emotion Analyzer</h2>
//       <textarea
//         className="w-full p-2 border border-gray-300 rounded-md"
//         rows="4"
//         placeholder="Enter your text..."
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <button
//         className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
//         onClick={handleAnalyze}
//       >
//         Analyze Emotion
//       </button>

//       {result && (
//   <div className="mt-4 p-4 bg-gray-100 rounded-md">
//     <p><strong>Predicted Emotion:</strong> {result.label}</p>
//     {/* <p><strong>Confidence:</strong> {Math.round(result.score * 100)}%</p> */}
//   </div>
// )}
//     </div>
//   );
// };

// export default EmotionAnalyzer;


import React, { useState } from 'react';
import axios from 'axios';
import '../styles/EmotionAnalyzer.css';

const EmotionAnalyzer = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    try {
      const response = await axios.post('http://localhost:5001/emotion-analysis', { text });
      setResult(response.data);
    } catch (error) {
      console.error('Error analyzing emotion:', error);
    }
  };

  const emojiMap = {
    joy: '😊',
    sadness: '😢',
    anger: '😠',
    fear: '😨',
    surprise: '😮',
    love: '❤️',
    neutral: '😐',
    disgust: '🤢',
  };

  return (
    <div className="emotion-container">
      <div className="emotion-card">
        <h2 className="emotion-title">🎯 Emotion Analyzer</h2>
        <textarea
          className="emotion-textarea"
          rows="4"
          placeholder="Enter a comment or sentence..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="emotion-button" onClick={handleAnalyze}>
          Analyze Emotion
        </button>

        {result && (
          <div className="emotion-result">
            <p><strong>Emotion:</strong> <span>{result.label}</span> <span>{emojiMap[result.label.toLowerCase()] || ''}</span></p>
            {/* <p><strong>Confidence:</strong> {Math.round(result.score * 100)}%</p> */}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmotionAnalyzer;
