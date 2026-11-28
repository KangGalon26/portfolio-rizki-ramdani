import { usePortfolio } from '../context/PortfolioContext.jsx'

export default function Footer() {
  const { data } = usePortfolio()
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {year} {data.hero.name} — {data.hero.location}
        </p>
        <p className="footer__sub">
          Fresh Graduate Informatics Engineering · Cyber Security · Full-Stack Engineer
        </p>
      </div>
    </footer>
  )
}
