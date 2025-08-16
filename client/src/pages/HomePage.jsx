// src/pages/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';
import HomeSlider from '../components/HomeSlider';
import AnalysisOptions from '../components/AnalysisOptions';
import FeedbackForm from '../components/FeedbackForm';
import RecentReviews from '../components/RecentReviews'
import Features from '../components/Features'
import Footer from '../components/Footer'

const HomePage = ({ user }) => {
  return (
    <>
    <HomeSlider />
    <AnalysisOptions/>
    <div id="features">
    <Features/>
    </div>
    <div id="feedback">
    {user && <FeedbackForm user={user} />}
    <RecentReviews />
    </div>
    {user && <Footer />}

    </>
  );
};

export default HomePage;
