const Resume = () => {
  return (
    <section className="resume-section" id="resume" >
      <h2 className="section-title">Resume</h2>

      <p className="resume-subtitle">
        Passionate Full Stack Developer aiming to build scalable and efficient
        web applications while continuously improving technical and professional skills.
      </p>

      <div className="resume-container">
        {/* LEFT COLUMN */}
        <div className="resume-column">
          <h3 className="resume-heading">Summary</h3>

          <div className="resume-item">
            <span className="dot"></span>
            <h4>Pawan Kindo</h4>
            <p className="italic">
              Passionate Full Stack Developer with hands-on experience in frontend
              and backend technologies. Skilled in building responsive web applications
              and eager to learn new technologies.
            </p>
            <ul>
              <li>Sundargarh, Odisha, India</li>
              <li>+91 7978353237</li>
              <li>pawankindo2003@gmail.com</li>
            </ul>
          </div>

          <h3 className="resume-heading">Education</h3>

          <div className="resume-item">
            <span className="dot"></span>
            <h4>B.Tech – Computer Science Engineering</h4>
            <span className="year">2023 – 2026</span>
            <p>Konark Institute of Science and Technology, Khordha</p>
            <p>CGPA: 6.5</p>
          </div>

          <div className="resume-item">
            <span className="dot"></span>
            <h4>Diploma – Computer Science Engineering</h4>
            <span className="year">2021 – 2023</span>
            <p>Swami Vivekananda School of Engineering, Bhubaneswar</p>
            <p>Percentage: 70%</p>
          </div>

          <div className="resume-item">
            <span className="dot"></span>
            <h4>Secondary School</h4>
            <span className="year">2018 – 2019</span>
            <p>Panchayat High School, Lankarbuda, Sundargarh</p>
            <p>Percentage: 57%</p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="resume-column">
          <h3 className="resume-heading">Professional Experience</h3>

          <div className="resume-item">
            <span className="dot"></span>
            <h4>Full Stack Developer Trainee</h4>
            <span className="year">Aug 2025 – Ongoing</span>
            <p><strong>CTTC, Bhubaneswar</strong></p>
            <ul>
              <li>Training in Java, Web Development, and Software Engineering</li>
              <li>Hands-on experience with HTML, CSS, JavaScript, JDBC, Servlets, and JSP</li>
              <li>Developed CRUD-based applications and admin dashboards</li>
              <li>Worked with Git and GitHub for version control</li>
            </ul>
          </div>

          <h3 className="resume-heading">Academic & Personal Projects</h3>

          <div className="resume-item">
            <span className="dot"></span>
            <ul>
              <li>Hotel Management System (Java, JDBC, MySQL)</li>
              <li>Library Management System</li>
              <li>Expense Tracker using JavaScript & localStorage</li>
              <li>Personal Portfolio Website</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
