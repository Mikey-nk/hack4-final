import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Track Your Carbon Footprint</h1>
        <p className="hero-subtitle">
          Use AI-powered insights to understand and reduce your environmental impact. 
          Calculate your carbon footprint across transportation, energy, diet, and lifestyle choices.
        </p>
        <Link to="/calculator" className="btn cta-button">
          Start Calculating
        </Link>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose EcoTracker?</h2>
        <div className="grid grid-3">
          <div className="card feature-card">
            <div className="feature-icon">
              🧮
            </div>
            <h3 className="feature-title">Accurate Calculations</h3>
            <p className="feature-description">
              Our advanced algorithms use real-time data to provide precise carbon footprint calculations 
              based on your lifestyle and consumption patterns.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">
              🤖
            </div>
            <h3 className="feature-title">AI-Powered Insights</h3>
            <p className="feature-description">
              Get personalized recommendations powered by artificial intelligence to help you 
              make more sustainable choices and reduce your environmental impact.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">
              📊
            </div>
            <h3 className="feature-title">Visual Analytics</h3>
            <p className="feature-description">
              Understand your carbon footprint through interactive charts and detailed breakdowns 
              that show exactly where your emissions come from.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">
              🎯
            </div>
            <h3 className="feature-title">Goal Setting</h3>
            <p className="feature-description">
              Set reduction targets and track your progress over time with our goal-setting 
              and monitoring features.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">
              🌍
            </div>
            <h3 className="feature-title">Global Impact</h3>
            <p className="feature-description">
              Compare your footprint to global averages and see how your efforts contribute 
              to worldwide sustainability goals.
            </p>
          </div>

          <div className="card feature-card">
            <div className="feature-icon">
              💡
            </div>
            <h3 className="feature-title">Smart Tips</h3>
            <p className="feature-description">
              Receive daily tips and actionable advice tailored to your lifestyle to help 
              you live more sustainably.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
