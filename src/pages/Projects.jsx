import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'Portfolio Website',
    description: 'A modern responsive React portfolio with routing, animations, and dark mode.',
    link: 'https://your-portfolio.vercel.app',
    tech: ['React', 'CSS', 'Vercel'],
  },
  {
    title: 'E-commerce UI',
    description: 'Frontend UI clone for a shoe store built with React and styled-components.',
    link: '#',
    tech: ['React', 'Styled-Components'],
  },
  {
    title: 'Weather App',
    description: 'Live weather checker app using OpenWeather API with responsive design.',
    link: '#',
    tech: ['JavaScript', 'API', 'Bootstrap'],
  },
];

function Projects() {
  return (
    <section className="projects-section">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projects.map((proj, index) => (
          <div key={index} className="project-card">
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <a href={proj.link} target="_blank" rel="noreferrer">Live Demo ↗</a>
            <div className="tech-tags">
              {proj.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;