import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section">
          <h3>Shopping App</h3>
          <p>Your one-stop shop for everything!</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <p>Home</p>
          <p>Products</p>
          <p>Services</p>
          <p>Offers</p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@shop.com</p>
          <p>Phone: +91 9876543210</p>
        </div>

      </div>

      <p className="footer-bottom">
        © 2026 Shopping App. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;