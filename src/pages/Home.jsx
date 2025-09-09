import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css'; // Hum iske liye CSS bhi banayenge

const Home = () => {
  return (
    <div className="home-container">
      <div className="content">
        <h1>Earthquake Visualizer</h1>
        <p>Visualizing recent earthquake activity around the world.</p>
        <Link to="/visualizer" className="map-button">
          EkVisual
        </Link>
      </div>
    </div>
  );
};

export default Home;