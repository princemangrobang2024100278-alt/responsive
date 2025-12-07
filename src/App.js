import React, { useEffect, useState } from "react";
import "./App.css";

import profileImage from "./images/profile.jpg";
import project1 from "./images/project1.jpg";
import project2 from "./images/project2.jpg";
import project3 from "./images/project3.jpg";

/* ---------------- NAVBAR WITH THEME TOGGLE ---------------- */

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">Prince Mangrobang Portfolio</div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? "🌞" : "🌙"}
      </button>
    </nav>
  );
}

/* ---------------- MAIN APP ---------------- */

function App() {
  /* THEME SYSTEM */
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  /* TEXT TYPING EFFECT */
  const roles = ["BSIT Student. . . . . .", "Web Developer. . . . . .", "HTML Designer. . . . . ."];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  /* PROJECT STATES */
  const [activeProject, setActiveProject] = useState(null);
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    if (subIndex === roles[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 900);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const speed = reverse ? 60 : 110;

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  /* PROJECT LIST */
  const projects = [
    {
      id: 1,
      img: project1,
      title: "Urban Gardening",
      desc:
        "An urban gardening project created by students to promote sustainable growing in small spaces while learning environmental responsibility.",
    },
    {
      id: 2,
      img: project2,
      title: "Programmed Sari-Sari Store",
      desc:
        "A JavaScript Sari-Sari store simulation handling inventory, pricing, and basic transactions to practice logic building.",
    },
    {
      id: 3,
      img: project3,
      title: "HTML Website",
      desc:
        "A simple HTML project showcasing structure, layout, and beginner-level web design concepts.",
    },
  ];

  return (
    <div>

      {/* NAVBAR */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* HOME SECTION */}
      <section id="home" className="home-section">

        {/* LEFT — Profile Image */}
        <div className="home-left">
          <div className="profile-circle">
            <img src={profileImage} alt="Profile" className="profile-img" />
          </div>
        </div>

        {/* RIGHT — Text */}
        <div className="home-right">
          <h1 className="hero-title">Hi, I'm Prince Alfred Mangrobang</h1>

          <p className="hero-subtitle">
            {roles[index].substring(0, subIndex)}
            <span className="typing-caret">|</span>
          </p>

          <p className="hero-description">
            A passionate IT student eager to learn, innovate, and create meaningful digital experiences through web development and modern technologies.
          </p>

          <div className="hero-icons">
            <a href="https://www.facebook.com/prince.mangrobang#" target="_blank" rel="noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://github.com/princemangrobang2024100278-alt" target="_blank" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.instagram.com/prinxezrc/" target="_blank" rel="noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="mailto:princemangrobang2024100278@gmail.com">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </section>

      {/* -------- ABOUT -------- */}
      <section id="about" className="about-section">
        <h2 className="about-title">About Me</h2>

        <div className="about-box">
          <p className="about-description">
            I am a BSIT student passionate about technology, UI development, and creating simple but meaningful projects. 
            I enjoy learning new tools—from web development to networking—and improving my skills through hands-on practice.
          </p>

          <div className="about-details">
            <p><span>Name:</span> Prince Alfred T. Mangrobang</p>
            <p><span>Phone:</span> (+63) 09669871391</p>
            <p><span>Experience:</span> Junior Developer</p>
            <p><span>Email:</span> princemangrobang2024100278@gmail.com</p>
            <p><span>Nationality:</span> Filipino</p>
            <p><span>Languages:</span> English, Filipino</p>
            <p><span>Address:</span> Camiling, Tarlac</p>
            <p><span>Skills:</span> Web Dev, Network Config, JavaScript</p>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects-section">
        <div className="projects-container">
       <h2 className="projects-title">My Projects</h2>

          <div className="projects-grid">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className={`project-card ${activeProject === proj.id ? "active" : ""}`}
                onClick={() =>
                  setActiveProject(activeProject === proj.id ? null : proj.id)
                }
              >
                <div
                  className="project-image-box"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomImage(proj.img);
                  }}
                >
                  <img src={proj.img} alt={proj.title} className="project-image" />
                </div>

                <h3 className="project-name">{proj.title}</h3>

                {activeProject === proj.id && (
                  <p className="project-desc">{proj.desc}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ZOOM MODAL */}
        {zoomImage && (
          <div className="zoom-overlay" onClick={() => setZoomImage(null)}>
            <div className="zoom-box" onClick={(e) => e.stopPropagation()}>
              <img src={zoomImage} className="zoom-img" alt="Zoom" />
              <button className="close-btn" onClick={() => setZoomImage(null)}>×</button>
            </div>
          </div>
        )}
      </section>
{/* SKILLS */}
<section id="skills" className="skills-section">
  
  {/* Title centered properly */}
  <h2 className="skills-title">My Skills</h2>

  <div className="skills-wrapper">

    {/* Segment 1 */}
    <div className="skills-group">
      <h3 className="skills-subtitle">Technical Skills</h3>

      <div className="skills-grid">
        <div className="skill-item">HTML</div>
        <div className="skill-item">JavaScript</div>
        <div className="skill-item">React</div>
        <div className="skill-item">Platform Technologies</div>
      </div>
    </div>

    {/* Segment 2 */}
    <div className="skills-group">
      <h3 className="skills-subtitle">IT & Networking Skills</h3>

      <div className="skills-grid">
        <div className="skill-item">Network Configuration</div>
        <div className="skill-item">Troubleshooting</div>
        <div className="skill-item">Basic Routing</div>
        <div className="skill-item">Website Development</div>
      </div>
    </div>

  </div>
</section>


      {/* -------- CONTACT SECTION -------- */}
      <section id="contact" className="contact-section">
        <h2 className="contact-title">Contact Me</h2>

        {/* --- CONTACT FORM --- */}
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            e.target.reset();
            alert("Message sent successfully!");
          }}
        >
          <input
            type="text"
            name="name"
            className="contact-input"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            className="contact-input"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            className="contact-textarea"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit" className="contact-btn">Send Message</button>
        </form>

        {/* --- SOCIAL ICONS --- */}
        <div className="contact-icons">
          <a href="https://www.facebook.com/prince.mangrobang#" target="_blank" rel="noreferrer">
            <i className="fab fa-facebook"></i>
          </a>

          <a href="https://github.com/princemangrobang2024100278-alt" target="_blank" rel="noreferrer">
            <i className="fab fa-github"></i>
          </a>

          <a href="https://www.instagram.com/prinxezrc/" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram"></i>
          </a>

          <a href="mailto:princemangrobang2024100278@gmail.com">
            <i className="fas fa-envelope"></i>
          </a>
        </div>
      </section>

    </div>
  );
}

export default App;
