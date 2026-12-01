import React from "react";
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SubstackIcon from './SubstackIcon';
import headshotImage from '../assets/images/Headshotcopy.png';
import '../assets/styles/Main.scss';

function Main() {
  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={headshotImage} alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://www.linkedin.com/in/jkenn05/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
            <a href="https://substack.com/@jkenn05/posts" target="_blank" rel="noreferrer"><SubstackIcon/></a>
          </div>
          <h1>Jeffrey Kennedy</h1>
          <p className="main-subtitle">Product Manager · Technical Program Manager · Engineer</p>
          <p className="main-bio">
            Undergraduate at the University of Washington finishing my Computer Science degree.
            Incoming PM Intern at Microsoft on Copilot and Agent Core.
            Heading to Georgia Tech for a Master's in Data Science starting January 2027.
          </p>
          <div className="mobile_social_icons">
            <a href="https://www.linkedin.com/in/jkenn05/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
            <a href="https://substack.com/@jkenn05/posts" target="_blank" rel="noreferrer"><SubstackIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
