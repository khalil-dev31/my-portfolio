import { ArrowDownRight, ArrowUpRight, Code2 } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-status">
          <span className="status-dot"></span>
          Open to opportunities
        </div>

        <p className="hero-intro">HELLO, I'M KHALIL</p>

        <h1>
          Building digital
          <br />
          experiences that
          <br />
          <span>make an impact.</span>
        </h1>

        <p className="hero-description">
          <p>
            I specialize in backend development, with a focus on building
            scalable server-side applications, designing RESTful APIs, and
            managing databases. I am passionate about developing secure,
            efficient, and reliable systems that deliver practical solutions to
            real-world challenges.
          </p>
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-primary-btn">
            View My Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="hero-secondary-btn">
            Contact Me <ArrowDownRight size={18} />
          </a>
        </div>

        <div className="hero-tech">
          <Code2 size={17} />
          <span>Web Development</span>
          <span className="tech-separator">/</span>
          <span>Backend Development</span>
          <span className="tech-separator">/</span>
          <span>Problem Solving</span>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="hero-circle hero-circle-one"></div>
        <div className="hero-circle hero-circle-two"></div>
        <div className="hero-square">
          <Code2 size={65} strokeWidth={1} />
        </div>
        <span className="decoration-text">
          CREATIVE
          <br />
          DEVELOPER
        </span>
      </div>

      <div className="hero-bottom">
        <span>PORTFOLIO — 2026</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

export default Hero;
