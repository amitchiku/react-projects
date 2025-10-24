import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css"; 

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.Mvcr0QDsGXOx29cSBfXd6AHaE7?pid=Api&P=0&h=180"
              className="logo-img"
              alt="Logo"
            />
          </Link>

          <div className="nav-buttons">
            <Link to="#" className="login-btn">
              Log in
            </Link>
            <Link to="#" className="get-started-btn">
              Get started
            </Link>
          </div>

          <div className="nav-links" id="mobile-menu-2">
            <ul className="nav-list">
              <li>
                <NavLink to="/" className="nav-item">
                 
            </NavLink>
              

             
                 
                 
                
              </li>
            </ul>
           
          </div>
        </div>
      </nav>
      
      
    </header>
  );
}

export default Header;
