import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { FaSmile, FaSadTear, FaReact, FaAngry, FaMeh } from "react-icons/fa";

const HomeSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const slides = [
    {
      icon: <FaSmile size={60} color="#fff" />,
      text: "We detect your happy moments 😊",
      bg: "/images/slide1.PNG"
    },
    {
      icon: <FaSadTear size={60} color="#fff" />,
      text: "Your sadness is safe with us 😢",
      bg: "/images/slide2.PNG"
    },
    {
      icon: <FaAngry size={60} color="#fff" />,
      text: "Feeling angry? We'll understand 😠",
      bg: "/images/slide1.PNG"
    },
    {
      icon: <FaMeh size={60} color="#fff" />,
      text: "Maybe you're just feeling neutral 😐",
      bg: "/images/slide2.PNG"
    },
    {
      icon: <FaReact size={60} color="#fff" />,
      text: "Powered by React & AI 💙",
      bg: "/images/slide1.PNG"
    }
  ];

  return (
    <div style={{
      maxWidth: "100%",
      margin: "auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div
              style={{
                height: "450px",
                backgroundImage: `url(${slide.bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                color: "#fff",
                overflow: "hidden"
              }}
            >
              {/* Dark Blur Overlay */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                backdropFilter: "blur(8px)",
                zIndex: 1
              }}></div>

              {/* Content */}
              <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "20px" }}>
                {slide.icon}
                <h2 style={{
                  marginTop: "20px",
                  fontSize: "2rem",
                  fontWeight: "bold",
                  textShadow: "1px 1px 5px rgba(0,0,0,0.7)"
                }}>
                  {slide.text}
                </h2>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HomeSlider;
