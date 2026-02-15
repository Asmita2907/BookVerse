import React from "react";
import "./Home.css";
import habit from "../assets/habit.jpg";
import aiEdge from "../assets/aiEdge.jpg";
import disruption from "../assets/disruption.jpg";
import first90 from "../assets/first90.jpg";
import remarkable from "../assets/remarkable.jpg";
import trust from "../assets/trust.jpg";



const Home = () => {
  return (
    <>
    <div className="home">
      <div className="overlay">
        <h1>BookVerse</h1>
        <p>Where Stories Come Alive 📖✨</p>
      </div>
    </div>
    <div className="home-container">
      <h1 className="home-title">
        Key Insights from any Book in Less than 15 Minutes
      </h1>

      <div className="book-row">
        <img src={habit} alt="Habit" />
        <img src={first90} alt="First 90 Days" />
        <img src={aiEdge} alt="AI Edge" />
        <img src={trust} alt="Trust & Inspire" />
        <img src={remarkable} alt="Remarkable" />
        <img src={disruption} alt="Leading Through Disruption" />
      </div>

      <a href="#" className="home-link">
        Read one of these bestsellers for free
      </a>
    </div>
    </>
  );
};

export default Home;
