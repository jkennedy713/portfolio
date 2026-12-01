import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGraduationCap, faCertificate } from '@fortawesome/free-solid-svg-icons';
import '../assets/styles/Education.scss';

function Education() {
  return (
    <div id="education">
      <div className="items-container">
        <h1>Education</h1>
        <div className="education-content">

          <div className="education-item">
            <div className="education-icon">
              <FontAwesomeIcon icon={faGraduationCap} size="2x"/>
            </div>
            <div className="education-details">
              <h3>University of Washington</h3>
              <h4>Computer Science</h4>
              <p>2023 – 2026</p>
              <p>Dean's List &nbsp;·&nbsp; <strong>Minors:</strong> Business, Cybersecurity</p>
            </div>
          </div>

          <div className="education-item">
            <div className="education-icon">
              <FontAwesomeIcon icon={faGraduationCap} size="2x"/>
            </div>
            <div className="education-details">
              <h3>Georgia Institute of Technology</h3>
              <h4>M.S. Data Science</h4>
              <p>Jan 2027 – May 2028 (Expected)</p>
              <p><strong>Tracks:</strong> Business & Computational Data</p>
            </div>
          </div>

          <div className="education-item">
            <div className="education-icon">
              <FontAwesomeIcon icon={faCertificate} size="2x"/>
            </div>
            <div className="education-details">
              <h3>AWS Certifications</h3>
              <h4>Amazon Web Services — August 2025</h4>
              <p>Solutions Architect Associate (SAA-C03)</p>
              <p><strong>Machine Learning Engineer Associate (MLA-C01)</strong></p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Education;
