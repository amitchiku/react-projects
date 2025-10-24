import React from "react";
import "./service.css";

function Services() {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <h1>Our <span>Services</span></h1>
        <p>
          We provide end-to-end solutions to bring your ideas to life — from web development to cloud deployment.
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-grid">
        <div className="service-card">
          <i className="fas fa-code icon"></i>
          <h3>Web Development</h3>
          <p>
            Build stunning, responsive, and high-performance websites using modern frameworks like React, Node.js, and Django.
          </p>
        </div>

        <div className="service-card">
          <i className="fas fa-cloud icon"></i>
          <h3>Cloud Solutions</h3>
          <p>
            We help deploy, manage, and scale your applications with AWS, Azure, and Google Cloud to ensure 24/7 availability.
          </p>
        </div>

        <div className="service-card">
          <i className="fas fa-pencil-ruler icon"></i>
          <h3>UI/UX Design</h3>
          <p>
            Create visually appealing, user-friendly interfaces designed for engagement and conversion.
          </p>
        </div>

        <div className="service-card">
          <i className="fas fa-shield-alt icon"></i>
          <h3>Cyber Security</h3>
          <p>
            Protect your data and applications from threats with our advanced security solutions and vulnerability testing.
          </p>
        </div>

        <div className="service-card">
          <i className="fas fa-database icon"></i>
          <h3>Database Management</h3>
          <p>
            Efficiently manage and optimize your databases using SQL, MongoDB, and Firebase for reliability and scalability.
          </p>
        </div>

        <div className="service-card">
          <i className="fas fa-mobile-alt icon"></i>
          <h3>App Development</h3>
          <p>
            Build cross-platform mobile apps that are fast, secure, and deliver seamless user experiences.
          </p>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <h2>Choose Your Plan</h2>
        <div className="pricing-cards">
          <div className="pricing-card">
            <h3>Basic</h3>
            <h4>$99</h4>
            <ul>
              <li>✔ Static Website</li>
              <li>✔ 1 Month Support</li>
              <li>✔ Free Hosting Setup</li>
            </ul>
            <button className="btn-primary">Get Started</button>
          </div>

          <div className="pricing-card featured">
            <h3>Professional</h3>
            <h4>$199</h4>
            <ul>
              <li>✔ Dynamic Website</li>
              <li>✔ 3 Months Support</li>
              <li>✔ Free Domain & Hosting</li>
            </ul>
            <button className="btn-primary">Choose Plan</button>
          </div>

          <div className="pricing-card">
            <h3>Enterprise</h3>
            <h4>$299</h4>
            <ul>
              <li>✔ Full Stack Solution</li>
              <li>✔ 6 Months Support</li>
              <li>✔ Cloud Deployment</li>
            </ul>
            <button className="btn-primary">Contact Us</button>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section">
        <h2>Ready to Build Something Amazing?</h2>
        <p>
          Let’s collaborate and turn your vision into reality. Contact our team today.
        </p>
        <button className="btn-secondary">Let’s Talk</button>
      </section>
    </div>
  );
}

export default Services;
