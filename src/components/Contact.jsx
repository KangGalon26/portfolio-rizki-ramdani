import { useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext.jsx'

export default function Contact() {
  const { data } = usePortfolio()
  const { contact } = data
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Pesan Portfolio — ${form.name}`)
    const body = encodeURIComponent(
      `Halo Rizki,\n\n${form.message}\n\n— ${form.name} (${form.email})`,
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section__title">Contact</h2>
        <span className="section__rule" aria-hidden="true" />
        <p className="contact__intro">
          {contact.availability}. Silakan hubungi saya melalui kontak di bawah ini.
        </p>
        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__row">
              <span className="contact__label">Email</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
            <div className="contact__row">
              <span className="contact__label">Telepon / WhatsApp</span>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
            </div>
            <div className="contact__row">
              <span className="contact__label">LinkedIn</span>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                {contact.linkedinLabel}
              </a>
            </div>
            <div className="contact__row">
              <span className="contact__label">Lokasi</span>
              <span>{contact.location}</span>
            </div>
          </div>
          <form className="contact__form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Nama</span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Nama Anda"
              />
            </label>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@contoh.com"
              />
            </label>
            <label className="field">
              <span>Pesan</span>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tulis pesan Anda…"
              />
            </label>
            <button type="submit" className="btn btn--accent">
              Kirim via Email
            </button>
            {sent && (
              <p className="contact__sent">
                Aplikasi email Anda telah dibuka dengan pesan yang sudah terisi.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
