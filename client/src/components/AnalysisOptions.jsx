import React from "react";
import { useNavigate } from "react-router-dom";

const AnalysisOptions = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "All Comments Analyzer",
      desc: "Dive deep into all comments to detect and count the number of positive, negative, and neutral reactions.uncover hidden emotions within user-generated content.",
      btn: "Analyze Posts",
      route: "/manage-posts",
      bgColor: "#fff",
    },
    {
      title: "Single Comment Emotion",
      desc: "Analyze a single comment to uncover the underlying emotion—detect joy, sadness, anger, fear, and more to understand the true tone behind the words.",
      btn: "Analyze Comments",
      route: "/emotion-analyzer",
      bgColor: "#fff"
    }
  ];

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      gap: "40px",
      flexWrap: "wrap",
      padding: "60px 20px"
    }}>
      {cards.map((card, i) => (
        <div key={i} style={{
          backgroundColor: card.bgColor,
          padding: "30px 25px",
          width: "300px",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
          transition: "transform 0.3s",
        }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          <h2 style={{ fontSize: "1.5rem", color: "#333", marginBottom: "10px" }}>{card.title}</h2>
          <p style={{ color: "#555", fontSize: "0.95rem", marginBottom: "20px" }}>{card.desc}</p>
          <button
            onClick={() => navigate(card.route)}
            style={{
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            {card.btn}
          </button>
        </div>
      ))}
    </div>
  );
};

export default AnalysisOptions;
