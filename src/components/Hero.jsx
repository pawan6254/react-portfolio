import { useEffect, useState } from "react";
import heroImg from "../assets/hero.png"; // add your image

const roles = [
  "Web Application Builder",
  "Full Stack Java Developer",
  "MERN Stack Developer"
];

const Hero = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const typing = setInterval(() => {
      if (charIndex < roles[index].length) {
        setText((prev) => prev + roles[index][charIndex]);
        setCharIndex(charIndex + 1);
      } else {
        setTimeout(() => {
          setText("");
          setCharIndex(0);
          setIndex((index + 1) % roles.length);
        }, 1500);
        clearInterval(typing);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [charIndex, index]);

  return (
    <section id="home" className="hero" >
      <div className="hero-left">
        <h1>
          Hi, I'm <span>Pawan Kindo</span>
        </h1>

        <h3 className="typing">
          {text}
          <span className="cursor">|</span>
        </h3>

        <p>
          Java Full Stack & MERN Stack Developer passionate about building
          scalable, secure, and responsive web applications. Experienced in
          Java, Spring Boot, React, Node.js, and database-driven systems with
          strong focus on clean code and user experience.
        </p>

        <button className="hero-btn"><a href="#projects">View Projects</a></button>
      </div>

      <div className="hero-right">
        <div className="image-wrapper">
          <img src={heroImg} alt="developer" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
