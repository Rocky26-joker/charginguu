import './Footer.css'

const Footer = () => {
  return (
    <div>
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">⚡ Charginguu</span>
            <p className="footer-tagline">
              Find, book, and pay for your mobile charging in one place.
            </p>
            <div className="footer-social">
              <a style={{ background: '#1877F2' }} href="https://facebook.com/charginguu" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a style={{ background: 'linear-gradient(90deg, #f9ce34 0%, #ee2a7b 50%, #6228d7 100%)' }} href="https://instagram.com/charginguu" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a style={{ background: '#1DA1F2', color: 'black' }} href="https://twitter.com/charginguu" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a href="/about">About Us</a>
            <a href="/careers">Careers</a>
            <a href="/blog">Blog</a>
          </div>

          <div className="footer-column">
            <h4>Support</h4>
            <a href="/help">Help Center</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>

          <div className="footer-column">
            <h4>Contact</h4>
            <p><i className="fas fa-map-marker-alt"></i> Hyderabad, Telangana, India</p>
            <p><i className="fas fa-phone"></i> +91 98765 43210</p>
            <p><i className="fas fa-envelope"></i> support@charginguu.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <h3>Charginguu © 2026. Find, book, and pay for your mobile charging in one place.</h3>
        </div>
      </footer>
    </div>
  )
}

export default Footer