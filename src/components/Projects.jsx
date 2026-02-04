const Projects = () => {
  const projects = [
    {
      title: "Hotel Management System",
      desc: "Full stack project using HTML, CSS, JavaScript, JDBC & MySQL.",
      github: "#",
      live: "#"
    },
    {
      title: "Library Management System",
      desc: "Book issue/return system with admin dashboard.",
      github: "#",
      live: "#"
    },
    {
      title: "Expense Tracker",
      desc: "Track daily expenses using JavaScript & localStorage.",
      github: "#",
      live: "#"
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio using HTML, CSS & JavaScript.",
      github: "#",
      live: "#"
    },
    {
      title: "To-Do App",
      desc: "Task manager with CRUD functionality.",
      github: "#",
      live: "#"
    }
  ];

  return (
    <section  id="projects" className="projects-section" >
      <h2 className="section-title">My Projects</h2>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>

            <div className="project-buttons">
              <a href={p.github}>GitHub</a>
              <a href={p.live}>Live</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
