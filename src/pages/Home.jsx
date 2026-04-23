import { Link } from 'react-router-dom';
import { Sprout, Crosshair, Zap, Microscope, Plane, TrendingUp } from 'lucide-react';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1>Revolutionizing Sugarcane Pathology</h1>
            <p>CaneVision AI utilizes advanced machine learning to detect Mosaic disease and other agricultural threats with unprecedented accuracy. Secure your crop yields today.</p>
            <Link to="/contact" className="btn primary-btn">Request Beta Access</Link>
          </div>
          <div className="hero-visual">
            <div className="scanner-box">
              <div className="scanner-line"></div>
              <Sprout size={80} className="sprout-icon" />
            </div>
            <div className="tech-stats">
              <div className="stat"><Crosshair size={20} className="stat-icon" /> 99.4% Accuracy</div>
              <div className="stat"><Zap size={20} className="stat-icon" /> Real-time Analysis</div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-header text-center">
            <h2>Advanced Analysis Tools</h2>
            <p>Empowering agronomists with next-generation artificial intelligence.</p>
          </div>
          <div className="features-grid mt-4">
            <div className="feature-card">
              <div className="icon-wrapper"><Microscope size={30} /></div>
              <h3>Pathology Detection</h3>
              <p>Instantly identify Mosaic disease, rust, and smut through deep neural networks trained on millions of samples.</p>
            </div>
            <div className="feature-card">
              <div className="icon-wrapper"><Plane size={30} /></div>
              <h3>Drone Integration</h3>
              <p>Seamlessly connect with agricultural drones to map out infected crop areas across hundreds of acres.</p>
            </div>
            <div className="feature-card">
              <div className="icon-wrapper"><TrendingUp size={30} /></div>
              <h3>Yield Forecasting</h3>
              <p>Leverage predictive models combining weather data and crop health to estimate seasonal yields accurately.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
