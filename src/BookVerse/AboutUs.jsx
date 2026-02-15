import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <>
    <div className="about">

      <section className="about-hero">
        <h1 className="gradient-text">
          Read Smarter. Learn Faster.
        </h1>
        <p>
          BookVerse transforms powerful books into short,
          actionable insights you can read in minutes.
        </p>
      </section>

      <section className="about-story">
        <div className="glass-card">
          <h2>Our Beginning</h2>
          <p>
            BookVerse started with one simple idea —
            knowledge should not feel overwhelming.
            We wanted to create a space where anyone
            can grow without spending hours reading.
          </p>
        </div>

        <div className="glass-card">
          <h2>Our Approach</h2>
          <p>
            We carefully extract the most valuable ideas,
            remove unnecessary details,
            and present them in a clean, easy format.
          </p>
        </div>

        <div className="glass-card">
          <h2>Who It’s For</h2>
          <p>
            Students, professionals, entrepreneurs —
            anyone who wants to learn consistently
            but has limited time.
          </p>
        </div>
      </section>

      <section className="about-stats">
        <div className="stat-card">
          <h2>120+</h2>
          <p>Books Simplified</p>
        </div>
        <div className="stat-card">
          <h2>15 Min</h2>
          <p>Average Read Time</p>
        </div>
        <div className="stat-card">
          <h2>10K+</h2>
          <p>Active Readers</p>
        </div>
      </section>

      <section className="about-values">
        <h2>Our Core Values</h2>
        <div className="values-container">
          <div className="value-card">
            <h3>Clarity</h3>
            <p>Simple language. No confusion. Pure understanding.</p>
          </div>

          <div className="value-card">
            <h3>Consistency</h3>
            <p>Small insights daily create powerful growth over time.</p>
          </div>

          <div className="value-card">
            <h3>Accessibility</h3>
            <p>Knowledge should be available to everyone.</p>
          </div>
        </div>
      </section>

    </div>
    <section className="about-cta">
  <h2>Ready to Start Learning Smarter?</h2>
  <button className="cta-btn">Explore Books</button>
</section>
</>
  );
};

export default AboutUs;
