import { useNavigate } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { exportPortfolioPdf } from '../utils/exportPdf.js'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Public navbar. Deliberately contains NO login link.
 * Hidden owner entry: triple-click the brand/name navigates to /owner.
 */
export default function Navbar() {
  const { data } = usePortfolio()
  const navigate = useNavigate()

  const handleBrandClick = (e) => {
    if (e.detail === 3) navigate('/owner')
  }

  const handlePdf = () => {
    exportPortfolioPdf(data)
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <button
          type="button"
          className="navbar__brand"
          onClick={handleBrandClick}
          title={data.hero.name}
        >
          <span className="navbar__brand-mark">RR</span>
          <span className="navbar__brand-name">{data.hero.name}</span>
        </button>
        <nav className="navbar__links" aria-label="Navigasi utama">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>
        <button type="button" className="btn btn--accent navbar__pdf" onClick={handlePdf}>
          Download PDF
        </button>
      </div>
    </header>
  )
}
