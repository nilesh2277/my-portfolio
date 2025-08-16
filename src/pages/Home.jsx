import React from "react";
import "./Home.css";

const projects = [
  {
    title: "Car Rental UI",
    tech: "React, CSS, Auth",
    video: "/videos/car-rental.mp4",
    image: "/videos/car-rental.jpg",
  },
  {
    title: "Portfolio v2",
    tech: "Vite, Animations",
    video: "/videos/portfolio-v2.mp4",
    image: "/videos/portfolio-v2.jpg",
  },
  {
    title: "Books Dashboard",
    tech: "Sheets + JS",
    video: "/videos/books-dash.mp4",
    image: "/videos/books-dash.jpg",
  },
  {
    title: "Luxury Real Estate",
    tech: "Landing + CTA",
    video: "/videos/realty.mp4",
    image: "/videos/realty.jpg",
  },
  {
    title: "CyberSec Notes",
    tech: "Docs + Snippets",
    video: "/videos/cybersec.mp4",
    image: "/videos/cybersec.jpg",
  },
  {
    title: "Shoes Store",
    tech: "E-Commerce",
    video: "/videos/shoes.mp4",
    image: "/videos/shoes.jpg",
  },
  {
    title: "UI Components Lab",
    tech: "React + Styled",
    video: "/videos/ui-lab.mp4",
    image: "/videos/ui-lab.jpg",
  },
];

function Home() {
  return (
    <section className="home">
      <div className="intro-container">
        <h1 className="fade-in">
          Hi, I’m <span className="name">Nilesh Sinha</span>
        </h1>
        <p className="fade-in delay">A Postgraduate in Computer Applications</p>
        <p className="fade-in delay2">
          Currently exploring opportunities in{" "}
          <span className="highlight">Front-End Development</span>
        </p>
      </div>

      <div className="projects-section">
        <h2>Featured Projects</h2>
        <div className="projects-carousel">
          <div className="carousel-track">
            {projects.map((p, idx) => (
              <div className="project-card" key={idx}>
                <div className="media-wrapper">
                  <video
                    src={p.video}
                    poster={p.image}
                    muted
                    loop
                    playsInline
                    preload="none"
                  />
                </div>
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <p>{p.tech}</p>
                </div>
              </div>
            ))}

            {/* Duplicate list for infinite scroll */}
            {projects.map((p, idx) => (
              <div className="project-card" key={`dup-${idx}`}>
                <div className="media-wrapper">
                  <video
                    src={p.video}
                    poster={p.image}
                    muted
                    loop
                    playsInline
                    preload="none"
                  />
                </div>
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <p>{p.tech}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
