import { usePortfolio } from '../context/PortfolioContext.jsx'

export default function Experience() {
  const { data } = usePortfolio()

  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <h2 className="section__title">Experience</h2>
        <span className="section__rule" aria-hidden="true" />
        <div className="timeline">
          {data.experiences.map((exp) => (
            <article key={exp.id} className="card timeline__card">
              <div className="card__meta">
                <span className="badge badge--red">{exp.period}</span>
                {exp.location && <span className="card__location">{exp.location}</span>}
              </div>
              <h3 className="card__title">{exp.role}</h3>
              <p className="card__company">
                {exp.company}
                {exp.division ? ` — ${exp.division}` : ''}
              </p>
              <p className="card__desc">{exp.description}</p>
              <ul className="card__points">
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
