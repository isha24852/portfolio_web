function Skills() {
  const skills = ["Java", "Python", "HTML", "CSS", "JavaScript", "React", "Spring Boot", "MySQL"]

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="grid">
        {skills.map(skill => (
          <div key={skill} className="card">{skill}</div>
        ))}
      </div>
    </section>
  )
}

export default Skills
