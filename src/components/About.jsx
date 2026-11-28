import { usePortfolio } from '../context/PortfolioContext.jsx'
import PhotoReveal from './PhotoReveal.jsx'

export default function About() {
  const { data } = usePortfolio()
  const { about } = data

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section__title">About Me</h2>
        <span className="section__rule" aria-hidden="true" />
        <div className="about__grid">
          <div className="about__text">
            <p className="about__bio">{about.bio}</p>

            <h3 className="about__subtitle">Pendidikan</h3>
            <ul className="about__list">
              {about.education.map((edu) => (
                <li key={edu.id} className="about__item">
                  <strong>
                    {edu.degree} — {edu.school}
                  </strong>
                  <span>
                    {edu.period}
                    {edu.detail ? ` · ${edu.detail}` : ''}
                  </span>
                </li>
              ))}
            </ul>

            {about.certifications.length > 0 && (
              <>
                <h3 className="about__subtitle">Sertifikasi</h3>
                <ul className="about__list">
                  {about.certifications.map((cert) => (
                    <li key={cert.id} className="about__item">
                      <strong>{cert.name}</strong>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h3 className="about__subtitle">Organisasi</h3>
            <ul className="about__list">
              {about.organisations.map((org) => (
                <li key={org.id} className="about__item">
                  <strong>
                    {org.role} — {org.org}
                  </strong>
                  <span>{org.period}</span>
                </li>
              ))}
            </ul>
          </div>

          {about.photos.length > 0 && (
            <div className="about__gallery">
              {about.photos.map((photo, i) => (
                <PhotoReveal
                  key={i}
                  src={photo}
                  alt={`Foto Rizki Ramdani ${i + 1}`}
                  className="about__gallery-item"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
