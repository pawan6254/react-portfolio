import aboutImg from "../assets/about.png"; // add your image


const About = () => {
  return (
    <section
      id="about"
      className="about"
    >
      <h2 className="section-title">About Me</h2>

      <div className="about-container">
        {/* LEFT IMAGE */}
        <div className="about-img">
          <img src={aboutImg} alt="About" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <h3>Pawan Kindo</h3>
          <h4>Full Stack Java Developer | MERN Stack Developer</h4>

          <p>
            I am a Full Stack Java and MERN Stack Developer with hands-on
            experience in building scalable, secure, and responsive web
            applications. I work with Java, Spring Boot, HTML, CSS, BootStrap, React,  and
            JavaScript for backend-driven applications, and use MongoDB,
            Express.js, React.js, and Node.js to develop modern full-stack web
            solutions. I am passionate about writing clean code, learning new
            technologies, and solving real-world problems through efficient
            system design.
          </p>

          <div className="about-info">
            <div>
              <p><span>Birthday:</span> 17 Feb</p>
              <p><span>Phone:</span> +91 7978353237</p>
              <p><span>City:</span> Bhubaneswar, Odisha</p>
              <p><span>LinkedIn:</span> pawan6254</p>
            </div>

            <div>
              <p><span>Age:</span> 22</p>
              <p><span>Degree:</span> Graduate</p>
              <p><span>Email:</span> pawankindo2003@gmail.com</p>
            </div>
          </div>

          <em className="about-quote">
            Passionate about learning new technologies and applying them to
            solve real-world problems.
          </em>
        </div>
      </div>
    </section>
  );
};

export default About;
