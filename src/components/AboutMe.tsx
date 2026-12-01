import React from "react";
import aboutImage from '../assets/images/about-image.png';
import '../assets/styles/AboutMe.scss';

function AboutMe() {
  return(
    <div id="about">
      <div className="items-container">
        <h1>About Me</h1>
        <div className="about-me-content">
          <div className="about-me-text">
            <p>
              I'm JJ — a product and technical program manager who builds AI products at the
              intersection of engineering, governance, and scale. I'm an undergraduate at the
              University of Washington finishing my Computer Science degree, and heading to
              Georgia Tech for a Master's in Data Science starting January 2027.
            </p>
            <p>
              My work spans cloud infrastructure at AWS, medical voice AI at Kyron, enterprise
              AI governance at a Fortune 50 technology organization, and an upcoming PM role
              at Microsoft on Copilot and Agent Core. I gravitate toward problems where
              technical depth and product judgment both matter.
            </p>
            <p>
              Outside of work, I teach robotics and AI to kids in Redmond through Robospark.
              I write about product thinking on Substack. I ride motorcycles, follow cars, and
              do photography. Based in the Greater Seattle area.
            </p>
          </div>
          <div className="about-me-image">
            <img src={aboutImage} alt="About me" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
