import "./Footer.css";
import {
  FaFacebook,
  FaInstagram,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>🍜 Chennai Street Food</h2>
          <p>
            Discover the best hidden street food spots across Chennai.
          </p>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaGithub />
            <FaLinkedin />
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">Categories</a>
          <a href="#">About</a>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>

          <p>📧 support@chennaistreeteats.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Chennai, Tamil Nadu</p>
        </div>

      </div>

      <hr />

      <div className="copyright">
        © 2026 Chennai Street Food | Designed & Developed by Priyanka C
      </div>
    </footer>
  );
}

export default Footer;