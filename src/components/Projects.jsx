import { ArrowUpRight, Code2 } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "Backend Development",
    title: "Multi-Tenant Project Management API",
    description:
      "A backend system designed to support multiple organizations with secure authentication, role-based access, and isolated organizational data.",
    technologies: ["Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/khalil-dev31/projectManagement",
  },
  {
    number: "02",
    category: "Full-Stack Development",
    title: "Spendly",
    description:
      "A personal expense management application with user authentication, database integration, and expense tracking.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/khalil-dev31/spendly",
  },
  {
    number: "03",
    category: "Web Development",
    title: "CareerHub",
    description:
      "A career-focused web application designed to connect users with career and professional opportunities.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/khalil-dev31/CareerHub-React",
  },
  {
    number: "04",
    category: "Backend Development",
    title: "Car Rental System",
    description:
      "A car rental application with server-side functionality and database integration for managing rental operations.",
    technologies: ["Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/khalil-dev31/express_project",
  },
];

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <span className="section-label">WHAT I'VE BUILT</span>

        <h2>
          Selected <span>Projects.</span>
        </h2>

        <p>
          A collection of projects where I turn ideas into functional
          applications and practical solutions.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
              <ArrowUpRight size={22} className="project-arrow" />
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-github"
            >
              <Code2 size={17} />
              GitHub Repository
              <ArrowUpRight size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
