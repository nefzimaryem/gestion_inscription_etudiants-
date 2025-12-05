import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">
      <h1>Welcome to the Airline Flight Academy</h1>
      <Link to="/registration">
        <button>Go to Registration</button>
      </Link>
    </div>
  );
};

export default Home;
