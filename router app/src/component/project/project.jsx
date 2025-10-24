import React from "react";
import "./project.css";

function Projects() {
  return (
    <div className="projects-section">
      <h1 className="projects-title">My Projects</h1>

      <div className="project-container">
        <div className="project-card">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.IW1Mb8DpHOWI3ZwaZncBhAHaFj?pid=Api&P=0&h=180"
            alt="Weather App"
            className="project-image"
          />
          <div className="project-info">
            <h2>Weather App</h2>
            <p>
              A responsive weather application that shows real-time weather data
              using the OpenWeather API and React.
            </p>
            <a href="#" className="view-btn">
              View Project
            </a>
          </div>
        </div>

        <div className="project-card">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.iwe_n3iJ9YUJrsqmGvhJFAHaEK?pid=Api&P=0&h=180"
            alt="E-Commerce Website"
            className="project-image"
          />
          <div className="project-info">
            <h2>E-Commerce Website</h2>
            <p>
              An online store with product listings, cart system, and order
              management built using React and FastAPI.
            </p>
            <a href="#" className="view-btn">
              View Project
            </a>
          </div>
        </div>

        <div className="project-card">
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.nY2Fa57Qot38DS0iuFcs8QHaD9?pid=Api&P=0&h=180"
            alt="Project Management Tool"
            className="project-image"
          />
          <div className="project-info">
            <h2>Project Management Tool</h2>
            <p>
              A task management dashboard with drag-and-drop functionality and
              analytics built using the MERN stack.
            </p>
            <a href="#" className="view-btn">
              View Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
