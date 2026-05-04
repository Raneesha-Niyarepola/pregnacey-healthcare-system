import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <div className="logo">🤰 AI Pregnancy Care</div>

        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </nav>

      <section className="hero-section">
        <div className="hero-text">
          <h1>Healthy Pregnancy</h1>
          <h3>AI Healthcare Assistant for Mothers</h3>
          <p>
            Get pregnancy risk prediction, postpartum support, ultrasound image
            analysis, fetal health support, and AI-based health guidance in one
            safe platform.
          </p>

          <button>Chat with AI Assistant</button>
        </div>

        <div className="hero-image">
          <img src="/pregnancy-home.png" alt="Healthy Pregnancy" />
        </div>
      </section>
      <section className="category-section">
  <h2>Explore Category</h2>
  <p className="category-subtitle">
    Choose one AI healthcare service to continue
  </p>

  <div className="category-grid">
    <div className="category-card">
      <h3>🖼️ Ultrasound Detection</h3>
      <p>Upload ultrasound images and detect fetal body parts.</p>
    </div>

    <div className="category-card">
      <h3>⚕️ Risk Prediction</h3>
      <p>Predict pregnancy health risk using medical details.</p>
    </div>

    <div className="category-card">
      <h3>👶 Postpartum Detection</h3>
      <p>Analyze postpartum risk using questionnaire answers.</p>
    </div>

    <div className="category-card">
      <h3>🎙️ Emotion Detection</h3>
      <p>Detect stress or emotion level using mother’s voice.</p>
    </div>

    <div className="category-card">
      <h3>💓 Baby Heart Prediction</h3>
      <p>Analyze fetal heartbeat audio for health support.</p>
    </div>
  </div>
</section>
    </div>
  );
}

export default Home;