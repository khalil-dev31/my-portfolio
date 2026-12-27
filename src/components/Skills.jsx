
import {
  Server,
  Database,
  Monitor,
  Code2,
  Terminal,
  Braces
} from "lucide-react";

import "./Skills.css";

function Skills() {
  const skillGroups = [
    {
      number: "01",
      title: "Backend Development",
      description: "Building server-side applications and APIs.",
      icon: Server,
      featured: true,
      skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"]
    },
    {
      number: "02",
      title: "Databases",
      description: "Database design, management and integration.",
      icon: Database,
      skills: ["MongoDB", "MySQL", "SQL"]
    },
    {
      number: "03",
      title: "Frontend Development",
      description: "Creating responsive and interactive interfaces.",
      icon: Monitor,
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap"]
    },
    {
      number: "04",
      title: "Programming & Tools",
      description: "Development tools and programming languages.",
      icon: Code2,
      skills: ["Python", "Java", "C", "C++", "C#", "Git", "GitHub"]
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-header">
        <span className="section-label">02 — TECHNICAL SKILLS</span>

        <h2>
          My technical
          <br />
          <span>toolkit.</span>
        </h2>

        <p>
          Technologies and tools I use to build,
          develop and deliver digital solutions.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div
              className={`skill-card ${group.featured ? "featured" : ""}`}
              key={group.number}
            >
              <div className="skill-card-top">
                <div className="skill-icon">
                  <Icon size={25} />
                </div>
                <span>{group.number}</span>
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="skills-footer">
        <Terminal size={18} />
        <span>Always learning. Always building.</span>
        <Braces size={18} />
      </div>
    </section>
  );
}

export default Skills;
