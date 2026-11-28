import { usePortfolio } from '../context/PortfolioContext.jsx'

export default function Skills() {
  const { data } = usePortfolio()

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <h2 className="section__title">My Skills</h2>
        <span className="section__rule" aria-hidden="true" />
        <div className="grid grid--skills">
          {data.skills.map((group) => (
            <article key={group.id} className="card skill-group">
              <h3 className="skill-group__title">{group.category}</h3>
              <div className="chips">
                {group.items.map((item) => (
                  <span key={item} className="chip chip--skill">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
