import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import './FindStation.css'

export default function FindStation() {
  const location = useLocation();
  const userName = location.state?.userName || "there";

  const [showWelcome, setShowWelcome] = useState(true);
  const [query, setQuery] = useState("");
  const [mapQuery, setMapQuery] = useState("");

  // Auto-dismiss the welcome overlay after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    if (query.trim()) {
      setMapQuery(query.trim());
    }
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&output=embed`;

  return (
    <div className="find-station-page">
      {showWelcome && (
        <div className="welcome-overlay" onClick={() => setShowWelcome(false)}>
          <div className="welcome-modal" onClick={(e) => e.stopPropagation()}>
            <span className="welcome-icon">⚡</span>
            <h3>Hey {userName}, welcome back!</h3>
            <p>Let's find a charging station near you.</p>
            <button
              className="button primary-btn"
              onClick={() => setShowWelcome(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}

      <div className="find-station-header">
        <h2>Book your charging station</h2>
        <p>Search any location to see nearby charging stations.</p>

        <form className="station-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search a location or station name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="button primary-btn">
            Search
          </button>
        </form>
      </div>

      <div className="map-wrapper">
        <iframe
          title="Charging station map"
          src={mapSrc}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        />
      </div>
    </div>
  );
}