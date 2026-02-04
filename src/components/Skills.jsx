import html from "../assets/html.png";
import css from "../assets/css.png";
import js from "../assets/js.png";
import java from "../assets/java.png";
import node from "../assets/nodejs.png";
import react from "../assets/react.png";
import bootstrap from "../assets/bootstrap.png";
import spring from "../assets/springboot.png";
import mysql from "../assets/mysql.png";
import github from "../assets/github.png";
import aws from "../assets/aws.png";


const Skills = () => {
  const skills = [
    { name: "HTML", icon: html },
    { name: "CSS", icon: css },
    { name: "JavaScript", icon: js },
    { name: "Java", icon: java },
    { name: "Node JS", icon: node },
    { name: "React JS", icon: react },
    { name: "Bootstrap", icon: bootstrap },
    { name: "Spring Boot", icon: spring },
    { name: "MySQL", icon: mysql },
    { name: "Git & GitHub", icon: github },
    { name: "AWS", icon: aws}
  ];

  return (
    <section className="skills-section" id="skills" >
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <img src={skill.icon} alt={skill.name} />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
