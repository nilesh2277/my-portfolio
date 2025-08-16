import React from 'react';
import './About.css';
import { FaReact, FaNodeJs, FaFigma, FaDatabase } from 'react-icons/fa';

function About() {
  return (
    <section className="about modern-about">
      <div className="about-text">
        <h2>About Me</h2>
        <p>
          I’m <strong>Nilesh Sinha</strong>, a Postgraduate in Computer Applications turned creative Front-End Developer.
          I specialize in crafting modern, responsive web interfaces that blend function and form.
        </p>
        <p>
          Currently diving deep into React, UI/UX trends, and animations to elevate the user experience. Always exploring tech with curiosity and building with purpose.
        </p>
      </div>

      <div className="about-skills">
        <h3>Skills & Tools</h3>
        <div className="skill-icons">
          <div><FaReact /> <span>React</span></div>
          <div><FaNodeJs /> <span>Node.js</span></div>
          <div><FaDatabase /> <span>MongoDB</span></div>
          <div><FaFigma /> <span>Figma</span></div>
        </div>
      </div>
    </section>
  );
}

export default About;
