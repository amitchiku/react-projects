import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css"; 


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">
            <Link to="/">
              <img
                src="https://tse3.mm.bing.net/th/id/OIP.jpLd-_FFm5nktmj6TtNtHAHaFj?pid=Api&P=0&h=180"
                alt="Logo"
              />
            </Link>
          </div>

          <div className="footer-links">
            <div>
              <h2>Resources</h2>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
              </ul>
            </div>
            <div>
              <h2>Follow us</h2>
              <ul>
                <li>
                  <a href="https://github.com/amitchiku" target="_blank" rel="noreferrer">Github</a>
                </li>
                <li><Link to="/">Discord</Link></li>
              </ul>
            </div>
            <div>
              <h2>Legal</h2>
              <ul>
                <li><Link to="/privacy policy">Privacy Policy</Link></li>
                <li><Link to="/terms">Terms & Conditions</Link></li>
                
              
              </ul>
            </div>
          </div>
        </div>

        <hr />

        <div className="footer-bottom">
          <span>
            © 2023 <a href="https://www.instagram.com/__amit__chiku__18/">Support</a>. All Rights Reserved.
          </span>

          <div className="footer-socials">
            <Link to="#">Facebook</Link>
            <Link to="#">Discord</Link>
            <Link to="#">Twitter</Link>
            <Link to="#">GitHub</Link>
            <Link to="#">Dribbble</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
