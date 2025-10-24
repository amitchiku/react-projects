import React from 'react';
import './Card.css'; // import the CSS file

export default function Card() {
  return (
    <div className="card">
      <a href="/">
        <img
          className="card-image"
          src="https://tse3.mm.bing.net/th/id/OIP.NCifqy0ZpdkL73G3O1ua9gHaEK?pid=Api&P=0&h=180"
          alt="product_image1"
        />
      </a>
      <div className="card-content">
        <a href="/">
          <h5 className="card-title">
           Complete Fullstack Developement Course With React And Django By amitchiku
          </h5>
        </a>
        <div className="card-rating">
          <div className="stars">
            <span className="star filled">&#9733;</span>
            <span className="star filled">&#9733;</span>
            <span className="star filled">&#9733;</span>
            <span className="star filled">&#9733;</span>
            <span className="star">&#9733;</span>
          </div>
          <span className="rating-value">4.0</span>
        </div>
        <div className="card-footer">
          <span className="price">$599</span>
          <a href="/" className="add-to-cart">
            Add to cart
          </a>
        </div>
      </div>
    </div>
  );
}
