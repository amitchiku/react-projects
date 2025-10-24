import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">DevVision</h2>
        <ul className="nav-links">
          <li>Home</li>
         <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
           <li><Link to="/project">Projects</Link></li>
       <li><Link to="/contact">Contact us</Link></li>
        </ul>
        <button className="btn-primary">Get Started</button>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            Empower Your <span>Web Journey</span>
          </h1>
          <p>
            Build stunning web applications with modern technology, powerful
            design, and optimized performance — all in one place.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Explore More</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.u4EBes6Muu2fy7iM8igMugHaFX?pid=Api&P=0&h=180"
            alt="Hero Illustration"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-image">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.17e7Z6gJbXGqjt5iV3CdUAHaE8?pid=Api&P=0&h=180"
            alt="About Us"
          />
        </div>
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            At DevVision, we are passionate about crafting innovative digital
            solutions. Our mission is to transform your ideas into reality
            through elegant design and robust code.
          </p>
          <p>
            With years of experience in front-end, back-end, and cloud
            solutions, we deliver excellence that powers modern businesses.
          </p>
          <button className="btn-primary">Read More</button>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2>Our Services</h2>
        <div className="service-cards">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>
              High-quality, scalable web apps with React, Node.js, and modern
              frameworks.
            </p>
          </div>
          <div className="service-card">
            <h3>Cloud Integration</h3>
            <p>
              Deploy and scale your applications on AWS, Azure, and Google Cloud
              with ease.
            </p>
          </div>
          <div className="service-card">
            <h3>UI/UX Design</h3>
            <p>
              Pixel-perfect, user-friendly interfaces built to engage and
              convert users.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>What our clinet says</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <p>
              “DevVision turned our outdated website into a stunning modern
              platform. Their attention to detail is unmatched.”
            </p>
            <h4>— simi gelhi</h4>
          </div>
          <div className="testimonial-card">
            <p>
              “Amazing team! They delivered the project before deadline with
              outstanding quality and design.”
            </p>
            <h4>— chhota jhia</h4>
          </div>
          <div className="testimonial-card">
            <p>
              “Professional, creative, and always available for feedback. Highly
              recommended!”
            </p>
            <h4>— simran rout</h4>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 DevVision | Designed with ❤️ by simran's lover</p>
      </footer>
    </div>
  );
}

export default Home;
