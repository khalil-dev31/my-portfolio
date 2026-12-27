import { Code2, Database, Layers3, ArrowUpRight } from "lucide-react";

import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-header">
        <span className="section-label">01 — ABOUT ME</span>

        <h2>
          More than just
          <br />
          <span>writing code.</span>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-text">
          <h3>
            I'm Khalil, a developer passionate about building meaningful digital
            experiences.
          </h3>

          <p>
            As a Computer Science graduate, I specialize in backend development,
            building scalable server-side applications, designing RESTful APIs,
            and managing databases. I'm passionate about developing reliable
            systems and turning complex problems into efficient technical
            solutions.
          </p>

          <p>
            My experience includes building web applications, developing backend
            systems, working with databases, and creating responsive user
            interfaces.
          </p>

          <p>
            I'm continuously exploring new technologies and improving my skills
            to turn ideas into reliable and functional applications.
          </p>

          <a href="#projects" className="about-link">
            Explore my projects
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <div className="about-card-icon">
              <Code2 size={25} />
            </div>
            <h4>Web Development</h4>
            <p>Creating responsive and interactive web applications.</p>
            <span>01</span>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <Database size={25} />
            </div>
            <h4>Backend Development</h4>
            <p>Building APIs, server-side logic and database systems.</p>
            <span>02</span>
          </div>

          <div className="about-card">
            <div className="about-card-icon">
              <Layers3 size={25} />
            </div>
            <h4>Problem Solving</h4>
            <p>Combining business understanding with technical solutions.</p>
            <span>03</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
