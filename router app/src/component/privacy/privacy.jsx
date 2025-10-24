import React from "react";
import "./privacy.css"; 

function Privacypolicy() {
  return (
    <div className="privacy-container">
      <div className="privacy-box">
        <h1>Privacy Policy</h1>
        <p className="intro">
          Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website or services.
        </p>

        <section>
          <h2>1. Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, and contact details when you register, subscribe, or contact us. We also collect non-personal data like browser type, IP address, and pages visited for analytics.
          </p>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>
            We use your information to improve user experience, communicate updates, process transactions, and ensure website security. We never sell or rent your personal information to third parties.
          </p>
        </section>

        <section>
          <h2>3. Cookies</h2>
          <p>
            We use cookies to enhance your browsing experience. You can choose to disable cookies in your browser settings, but some parts of the site may not function properly.
          </p>
        </section>

        <section>
          <h2>4. Data Protection</h2>
          <p>
            We take appropriate security measures to protect your data from unauthorized access, alteration, or disclosure. However, no system is completely secure, and we cannot guarantee absolute protection.
          </p>
        </section>

        <section>
          <h2>5. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of those sites. Please review their privacy policies separately.
          </p>
        </section>

        <section>
          <h2>6. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2>7. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us at:
            <br />
            <strong>Email:</strong> support@example.com
          </p>
        </section>

        <footer>
          <p>Last updated: October 2025</p>
        </footer>
      </div>
    </div>
  );
};

export default Privacypolicy;
