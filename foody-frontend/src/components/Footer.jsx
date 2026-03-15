import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <div className="logo footer-logo" style={{ color: '#fff', fontSize: '28px', fontWeight: '900', letterSpacing: '-1.5px', marginBottom: '15px' }}>Foody</div>
          <p style={{ color: '#93959f', fontSize: '14px' }}>© 2026 Foody Technologies Pvt. Ltd</p>
          <p style={{ color: '#93959f', fontSize: '13px', marginTop: '10px' }}>Better food for better days.</p>
        </div>
        <div className="footer-section">
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Team</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact us</h4>
          <ul>
            <li>Help & Support</li>
            <li>Partner with us</li>
            <li>Ride with us</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li>Terms & Conditions</li>
            <li>Cookie Policy</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div className="footer-section app-links">
          <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" />
          </a>
          <a href="https://play.google.com" target="_blank" rel="noopener noreferrer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
