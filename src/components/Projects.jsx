import { usePortfolio } from '../context/PortfolioContext.jsx'

export default function Projects() {
  const { data } = usePortfolio()

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <span className="section__rule" aria-hidden="true" />
        <div className="grid grid--cards">
          {data.projects.map((proj) => (
            <article key={proj.id} className="card project-card">
              <h3 className="card__title">{proj.title}</h3>
              <p className="card__desc">{proj.description}</p>
              <div className="chips">
                {proj.tech.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-card__footer">
                {proj.link ? (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card__link"
                  >
                    Lihat Repository →
                  </a>
                ) : (
                  <span className="project-card__source">{proj.source}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
