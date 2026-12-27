// import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        KK<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-cta">
        Let's Talk <ArrowUpRight size={17} />
      </a>
    </nav>
  );
}

export default Navbar;
