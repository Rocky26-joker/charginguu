import './App.css'
import './Homepage.css'
import './FindStation'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OtpCreation from './OtpCreation';

const HomePage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showOtp, setShowOtp] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const namePart = form.email.split("@")[0] || "there";
    const displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);


    navigate("/FindStation", { state: { userName: displayName } });
  }

  return (
    <div className="app-shell">
      <main className="hero-section" id="home">
        <div className="hero-copy">
          <span className="eyebrow">Smart charging on demand</span>
          <h1 style={{ color: '#fcf7eb' }}>
            Reserve charging spots for your phone, tablet, and small devices.
          </h1>
          <p>
            Charginguu helps you find, book, and pay for nearby charging stations quickly and securely.
          </p>
          <div className="hero-actions">
            <a className="button primary-btn" href="/#login">Start booking</a>
            <a className="button secondary-btn" href="/#features">See features</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-header">
              <span>Charginguu</span>
              <span className="status-pill">Live</span>
            </div>
            <div className="hero-card-body">
              <h2>Nearby charger found</h2>
              <p>Reserve a spot at Dock 9, Downtown Plaza.</p>
            </div>
            <div className="hero-card-details">
              <div>
                <strong>2 min</strong>
                <span>walk</span>
              </div>
              <div>
                <strong>$2.50</strong>
                <span>per session</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="features-section" id="features">
        <div className="section-heading">
          <h2 style={{ color: '#0B6E99', textAlign: 'center' }}>Features</h2>
          <h3 style={{ textAlign: 'center' }}>Fast, flexible charging reservations</h3>
        </div>
        <div className='run-wrapper'>
          <div className="feature-grid">
            <article>
              <h3>Find nearby spots</h3>
              <p>Browse charging locks and hubs close to you with location-based search.</p>
            </article>
            <article>
              <h3>Quick booking</h3>
              <p>Reserve a charging station in seconds and keep your device powered when you need it.</p>
            </article>
            <article>
              <h3>24/7 hour support</h3>
              <p>Get help any time a station or booking doesn't go as planned.</p>
            </article>
            <article>
              <h3>Secure payments</h3>
              <p>Pay directly through the app with a safe checkout flow for all devices.</p>
            </article>
            <article>
              <h3>Find nearby spots</h3>
              <p>Browse charging locks and hubs close to you with location-based search.</p>
            </article>
            <article>
              <h3>Quick booking</h3>
              <p>Reserve a charging station in seconds and keep your device powered when you need it.</p>
            </article>
            <article>
              <h3>Secure payments</h3>
              <p>Pay directly through the app with a safe checkout flow for all devices.</p>
            </article>
            <article>
              <h3>24/7 hour support</h3>
              <p>Get help any time a station or booking doesn't go as planned.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="login-section" id="login">
        <div className="login-panel">
          <div className="login-intro">
            <span>Member login</span>
            <h2>Sign in and charge with confidence</h2>
            <p>Access your reservations and manage your bookings from one place.</p>
          </div>
          <form className="login-form" onSubmit={handleSubmit}>
            <label>
              Email address
              <input type="email"
                placeholder="you@example.com"
                name='email'
                value={form.email}
                onChange={handleChange}
                required />
            </label>
            <label>
              Password
              <input type="password"
                name='password'
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required />
            </label>
            <button type="submit" className="button primary-btn">Log in</button>
            <div className="login-footnote">
              <a href="#">Forgot password?</a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowOtp(true);
                }}
              >
                Create account
              </a>
            </div>
          </form>
        </div>
        <div className="login-benefits">
          <h3>Why Charginguu?</h3>
          <ul>
            <li>Instant reservation confirmations</li>
            <li>Available charging slots for small electronic devices</li>
            <li>Location-aware route guidance</li>
          </ul>
        </div>
      </section>

      {showOtp && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 16,
          }}
          onClick={() => setShowOtp(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 440,
              borderRadius: 20,
              overflow: 'hidden',
              boxShadow: '0 24px 70px rgba(0,0,0,0.35)',
              background: '#0B0E14',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'flex-end', padding: 12 }}>
              <button
                onClick={() => setShowOtp(false)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#fff',
                  fontSize: 24,
                  cursor: 'pointer',
                }}
                aria-label="Close OTP modal"
              >
                ×
              </button>
            </div>
            <OtpCreation />
          </div>
        </div>
      )}

      {/* <footer className="footer">
        <p>Charginguu © 2026. Find, book, and pay for your mobile charging in one place.</p>
      </footer> */}
    </div>
  )
}

export default HomePage;
