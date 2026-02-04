const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT */}
        <div className="footer-col">
          <h3 className="footer-title">Pawan Kindo</h3>
          <p className="footer-text">
            Java Full Stack & MERN Stack Developer passionate about building
            scalable, secure, and user-friendly web applications.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#resume">Resume</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h4 className="footer-heading">Connect</h4>
          <ul className="footer-links">
            <li><a href="https://github.com/" target="_blank">GitHub</a></li>
            <li><a href="https://linkedin.com/" target="_blank">LinkedIn</a></li>
            <li><a href="mailto:pawankindo2003@gmail.com">Email</a></li>
          </ul>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 Pawan Kindo. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
