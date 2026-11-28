import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext.jsx'

/**
 * Hidden owner login page (route /owner).
 * Not linked or mentioned anywhere in the public UI — the owner reaches it
 * by typing the URL directly or triple-clicking the navbar brand.
 */
export default function AdminLogin() {
  const { login, isAuthed } = usePortfolio()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthed) {
    navigate('/admin', { replace: true })
    return null
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (login(username.trim(), password)) {
      navigate('/admin', { replace: true })
    } else {
      // Generic error — never reveal whether the username or password was wrong.
      setError('Username atau password salah.')
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <p className="login-card__mark">RR</p>
        <h1>Owner Login</h1>
        <p className="login-card__sub">Masuk untuk mengelola konten portfolio.</p>
        {error && (
          <p className="login-card__error" role="alert">
            {error}
          </p>
        )}
        <label className="field">
          <span>Username</span>
          <input
            type="text"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn btn--accent btn--block">
          Login
        </button>
        <Link to="/" className="login-card__back">
          ← Kembali ke Portfolio
        </Link>
      </form>
    </div>
  )
}
