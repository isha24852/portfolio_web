function Projects() {
  const projects = [
    {
      title: "Online Registration Website",
      description: "A comprehensive registration system with user authentication and data management.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
      tags: ["Java", "MySQL", "HTML", "CSS"],
      github: "https://github.com/isha24852",
      demo: "#"
    },
    {
      title: "Online Grocery Processing System",
      description: "Full-stack e-commerce platform for grocery shopping with order management.",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=250&fit=crop",
      tags: ["Spring Boot", "MySQL", "React"],
      github: "https://github.com/isha24852",
      demo: "#"
    }
  ]

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map(project => (
          <div key={project.title} className="card">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map(tag => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="links">
              <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
