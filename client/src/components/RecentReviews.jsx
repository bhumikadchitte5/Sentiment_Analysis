// import React, { useEffect, useState } from 'react';
// import '../styles/Feedback.css';
// import { FaUserCircle } from 'react-icons/fa'; // user icon

// const RecentReviews = () => {
//   const [reviews, setReviews] = useState([]);

//   useEffect(() => {
//     fetch('http://localhost:5000/api/feedback/recent')
//       .then(res => res.json())
//       .then(data => setReviews(data));
//   }, []);

//   return (
//     <div className="recent-reviews">
//       <h3>Recent Reviews</h3>
//       <div className="review-list">
//         {reviews.map((rev, idx) => (
//           <div key={idx} className="review-card">
//             <div className="user-info">
//               <FaUserCircle className="user-icon" />
//               <strong>{rev.username}</strong>
//             </div>
//             <div className="stars">
//               {[...Array(5)].map((_, i) => (
//                 <span key={i} className={i < rev.rating ? 'filled' : ''}>★</span>
//               ))}
//             </div>
//             <p>{rev.message}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default RecentReviews;


import React, { useEffect, useState } from 'react';
import '../styles/Feedback.css';
import { FaUserCircle } from 'react-icons/fa';

const RecentReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/feedback/recent')
      .then(res => res.json())
      .then(data => setReviews(data));
  }, []);

  return (
    <div className="recent-reviews">
      <h3>Recent Reviews</h3>
      <div className="marquee-container">
        <div className="marquee-track">
          {reviews.concat(reviews).map((rev, idx) => (  // duplicated to loop smoothly
            <div key={idx} className="review-card">
              <div className="user-info">
                <FaUserCircle className="user-icon" />
                <strong>{rev.username}</strong>
              </div>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < rev.rating ? 'filled' : ''}>★</span>
                ))}
              </div>
              <p>{rev.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentReviews;
