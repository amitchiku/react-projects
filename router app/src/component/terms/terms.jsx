import React from "react";
import "./terms.css";

function Terms() {
  return (
    <div className="container">
      <h1>Terms and Conditions</h1>
      <p className="updated">Last updated: October 11, 2025</p>

      <section>
        <h2>1. Introduction</h2>
        <p>
          Welcome to our website. By accessing or using our site, you agree to
          comply with and be bound by these terms and conditions.
        </p>
      </section>

      <section>
        <h2>2. Use of the Website</h2>
        <p>
          You agree to use the website only for lawful purposes and in a way
          that does not infringe upon the rights of, restrict, or inhibit anyone
          else’s use and enjoyment of the website.
        </p>
      </section>

      <section>
        <h2>3. Intellectual Property</h2>
        <p>
          All content, trademarks, and data on this website are the property of
          their respective owners and are protected by copyright and
          intellectual property laws.
        </p>
      </section>

      <section>
        <h2>4. Limitation of Liability</h2>
        <p>
          We are not responsible for any damages arising from the use or
          inability to use this website or the information contained herein.
        </p>
      </section>

      <section>
        <h2>5. Changes to These Terms</h2>
        <p>
          We may revise these terms at any time without prior notice. Please
          review this page regularly to stay updated.
        </p>
      </section>

      <section>
        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us at{" "}
          <a href="mailto:support@example.com">support@example.com</a>.
        </p>
      </section>

      <button className="accept-btn">Accept & Continue</button>
    </div>
  );
}

export default Terms;
