import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faProductHunt, faAws, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
  "Product Strategy",
  "Roadmap Planning",
  "PRDs & Requirements",
  "KPI Design",
  "Cross-Functional Execution",
  "Voice AI & Conversational Design",
];

const labelsSecond = [
  "AWS (SA Associate + ML Engineer)",
  "React & TypeScript",
  "PostgreSQL & Supabase",
  "Power Platform",
  "Playwright E2E",
  "CI/CD",
];

const labelsThird = [
  "AI Governance & RBAC",
  "Prompt Engineering",
  "LLMs & Agentic Workflows",
  "Model Evaluation",
  "A/B Testing",
  "Responsible AI Policy",
];

function Expertise() {
  return (
    <div id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>
        <div className="skills-grid">
          <div className="skill">
            <FontAwesomeIcon icon={faProductHunt} size="3x"/>
            <h3>Product Management</h3>
            <p>Lead AI products end to end — from discovery through delivery — owning strategy, requirements, stakeholder alignment, and outcome metrics across engineering, design, and compliance teams.</p>
            <div className="flex-chips">
              <span className="chip-title">Focus Areas:</span>
              {labelsFirst.map((label, index) => (
                <Chip key={index} className='chip' label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faAws} size="3x"/>
            <h3>Cloud & Engineering</h3>
            <p>Build and ship full-stack systems across cloud infrastructure, databases, and modern web. AWS-certified with hands-on experience spanning dashboards, APIs, auth, and end-to-end testing. AWS SAA-C03 · MLA-C01.</p>
            <div className="flex-chips">
              <span className="chip-title">Focus Areas:</span>
              {labelsSecond.map((label, index) => (
                <Chip key={index} className='chip' label={label} />
              ))}
            </div>
          </div>

          <div className="skill">
            <FontAwesomeIcon icon={faPython} size="3x"/>
            <h3>Applied AI</h3>
            <p>Design and govern applied AI systems with emphasis on responsible deployment, audit trails, and real-world performance. Experienced in LLM product development, AI governance frameworks, and agentic workflows.</p>
            <div className="flex-chips">
              <span className="chip-title">Focus Areas:</span>
              {labelsThird.map((label, index) => (
                <Chip key={index} className='chip' label={label} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Expertise;
