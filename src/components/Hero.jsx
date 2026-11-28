import { usePortfolio } from '../context/PortfolioContext.jsx'
import { exportPortfolioPdf } from '../utils/exportPdf.js'
import PhotoReveal from './PhotoReveal.jsx'

export default function Hero() {
  const { data } = usePortfolio()
  const { hero, contact } = data

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">Halo, saya</p>
          <h1 className="hero__name">{hero.name}</h1>
          <p className="hero__title">{hero.title}</p>
          <p className="hero__summary">{hero.summary}</p>
          <p className="hero__location">📍 {hero.location}</p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--accent">
              Lihat Projects
            </a>
            <a href="#contact" className="btn btn--outline">
              Hubungi Saya
            </a>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => exportPortfolioPdf(data)}
            >
              Download PDF
            </button>
          </div>
          <div className="hero__quick">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span aria-hidden="true">·</span>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="hero__photo">
          <PhotoReveal src={hero.photo} alt={`Foto ${hero.name}`} />
        </div>
      </div>
    </section>
  )
}
