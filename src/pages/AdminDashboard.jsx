import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { processUpload } from '../utils/image.js'
import { exportPortfolioPdf, slideCount } from '../utils/exportPdf.js'

const TABS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
  { id: 'security', label: 'Keamanan' },
]

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

function Field({ label, value, onChange, type = 'text', placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

function TextAreaField({ label, value, onChange, rows = 4, placeholder, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea
        rows={rows}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {hint && <small className="field__hint">{hint}</small>}
    </label>
  )
}

/** File picker that validates, downscales and returns a base64 data URL. */
function PhotoUpload({ label, onUploaded, current, onRemove }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError('')
    setBusy(true)
    try {
      const { dataUrl } = await processUpload(file)
      onUploaded(dataUrl)
    } catch (err) {
      setError(err.message || 'Gagal mengunggah foto.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="photo-upload">
      <span className="field__label">{label}</span>
      {current && (
        <div className="photo-upload__preview">
          <img src={current} alt="Preview foto" />
          <button type="button" className="btn btn--small btn--ghost" onClick={onRemove}>
            Hapus foto
          </button>
        </div>
      )}
      <input type="file" accept="image/*" onChange={handleFile} disabled={busy} />
      <small className="field__hint">
        Maks. 800 KB (JPG/PNG/WebP). Foto otomatis diperkecil ke maks. 800px sebelum disimpan.
      </small>
      {busy && <small className="field__hint">Memproses foto…</small>}
      {error && <p className="form-error">{error}</p>}
    </div>
  )
}

const emptyExperience = () => ({
  id: uid(),
  company: '',
  role: '',
  division: '',
  period: '',
  location: '',
  description: '',
  points: [],
})

const emptyProject = () => ({
  id: uid(),
  title: '',
  description: '',
  tech: [],
  link: '',
  source: '',
})

export default function AdminDashboard() {
  const { data, setData, updateSection, logout, creds, changeCreds, resetData } =
    usePortfolio()
  const navigate = useNavigate()
  const [tab, setTab] = useState('hero')
  const [notice, setNotice] = useState('')
  const [editingExp, setEditingExp] = useState(null)
  const [editingProj, setEditingProj] = useState(null)
  const [newSkillCat, setNewSkillCat] = useState('')
  const [newSkillItems, setNewSkillItems] = useState('')
  const [pwForm, setPwForm] = useState({ username: creds.username, password: '' })

  const flash = (msg) => {
    setNotice(msg)
    setTimeout(() => setNotice(''), 3000)
  }

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  const handleReset = () => {
    if (
      window.confirm(
        'Reset semua konten ke data awal (CV)? Semua perubahan Anda akan hilang.',
      )
    ) {
      resetData()
      flash('Konten direset ke data awal.')
    }
  }

  const saveExperience = () => {
    if (!editingExp.company.trim() || !editingExp.role.trim()) {
      flash('Perusahaan dan jabatan wajib diisi.')
      return
    }
    const list = data.experiences.some((e) => e.id === editingExp.id)
      ? data.experiences.map((e) => (e.id === editingExp.id ? editingExp : e))
      : [...data.experiences, editingExp]
    setData({ ...data, experiences: list })
    setEditingExp(null)
    flash('Experience disimpan.')
  }

  const saveProject = () => {
    if (!editingProj.title.trim()) {
      flash('Judul project wajib diisi.')
      return
    }
    const list = data.projects.some((p) => p.id === editingProj.id)
      ? data.projects.map((p) => (p.id === editingProj.id ? editingProj : p))
      : [...data.projects, editingProj]
    setData({ ...data, projects: list })
    setEditingProj(null)
    flash('Project disimpan.')
  }

  const addSkillGroup = () => {
    if (!newSkillCat.trim() || !newSkillItems.trim()) {
      flash('Nama kategori dan minimal satu skill wajib diisi.')
      return
    }
    const items = newSkillItems
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    setData({
      ...data,
      skills: [...data.skills, { id: uid(), category: newSkillCat.trim(), items }],
    })
    setNewSkillCat('')
    setNewSkillItems('')
    flash('Kategori skill ditambahkan.')
  }

  const handlePassword = (e) => {
    e.preventDefault()
    if (!pwForm.username.trim() || pwForm.password.length < 6) {
      flash('Username wajib diisi dan password minimal 6 karakter.')
      return
    }
    changeCreds(pwForm.username.trim(), pwForm.password)
    setPwForm({ ...pwForm, password: '' })
    flash('Kredensial login berhasil diubah. Gunakan kredensial baru saat login berikutnya.')
  }

  return (
    <div className="admin">
      <header className="admin__header">
        <div className="container admin__header-inner">
          <div>
            <h1>Dashboard Owner</h1>
            <p>
              Kelola konten portfolio — perubahan tersimpan otomatis di browser ini
              (localStorage) dan langsung tampil di situs publik.
            </p>
          </div>
          <div className="admin__header-actions">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => exportPortfolioPdf(data)}
            >
              Download PDF ({slideCount(data)} slide)
            </button>
            <Link to="/" className="btn btn--ghost">
              Lihat Situs
            </Link>
            <button type="button" className="btn btn--accent" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container admin__body">
        {notice && (
          <p className="admin__notice" role="status">
            {notice}
          </p>
        )}

        <nav className="admin__tabs" aria-label="Bagian portfolio">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`admin__tab ${tab === t.id ? 'admin__tab--active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {/* ---------- HERO ---------- */}
        {tab === 'hero' && (
          <section className="admin__panel">
            <h2>Hero Section</h2>
            <Field
              label="Nama"
              value={data.hero.name}
              onChange={(v) => updateSection('hero', { name: v })}
            />
            <Field
              label="Judul / Headline"
              value={data.hero.title}
              onChange={(v) => updateSection('hero', { title: v })}
            />
            <TextAreaField
              label="Ringkasan"
              value={data.hero.summary}
              onChange={(v) => updateSection('hero', { summary: v })}
            />
            <Field
              label="Lokasi"
              value={data.hero.location}
              onChange={(v) => updateSection('hero', { location: v })}
            />
            <PhotoUpload
              label="Foto Hero"
              current={data.hero.photo}
              onUploaded={(url) => updateSection('hero', { photo: url })}
              onRemove={() => updateSection('hero', { photo: '' })}
            />
          </section>
        )}

        {/* ---------- ABOUT ---------- */}
        {tab === 'about' && (
          <section className="admin__panel">
            <h2>About Me</h2>
            <TextAreaField
              label="Bio"
              rows={6}
              value={data.about.bio}
              onChange={(v) => updateSection('about', { bio: v })}
            />
            <TextAreaField
              label="Pendidikan (satu baris per item: Gelar — Sekolah | Periode | Detail)"
              rows={3}
              value={data.about.education
                .map((e) => `${e.degree} — ${e.school} | ${e.period} | ${e.detail || ''}`)
                .join('\n')}
              onChange={(v) =>
                updateSection('about', {
                  education: v
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line, i) => {
                      const [left, period = '', detail = ''] = line.split('|').map((s) => s.trim())
                      const [degree = '', school = ''] = left.split('—').map((s) => s.trim())
                      return {
                        id: data.about.education[i]?.id || uid(),
                        degree,
                        school,
                        period,
                        detail,
                      }
                    }),
                })
              }
              hint="Contoh: S1 Teknik Informatika — Universitas Langlangbuana | 2022–2026 | IPK 3,63 — Cum Laude"
            />
            <TextAreaField
              label="Sertifikasi (satu per baris)"
              rows={2}
              value={data.about.certifications.map((c) => c.name).join('\n')}
              onChange={(v) =>
                updateSection('about', {
                  certifications: v
                    .split('\n')
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((name, i) => ({
                      id: data.about.certifications[i]?.id || uid(),
                      name,
                    })),
                })
              }
            />
            <TextAreaField
              label="Organisasi (satu baris per item: Jabatan — Organisasi | Periode)"
              rows={3}
              value={data.about.organisations
                .map((o) => `${o.role} — ${o.org} | ${o.period}`)
                .join('\n')}
              onChange={(v) =>
                updateSection('about', {
                  organisations: v
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line, i) => {
                      const [left, period = ''] = line.split('|').map((s) => s.trim())
                      const [role = '', org = ''] = left.split('—').map((s) => s.trim())
                      return {
                        id: data.about.organisations[i]?.id || uid(),
                        role,
                        org,
                        period,
                      }
                    }),
                })
              }
            />
            <div className="photo-upload">
              <span className="field__label">Galeri Foto About</span>
              <div className="admin__gallery">
                {data.about.photos.map((photo, i) => (
                  <div key={i} className="admin__gallery-item">
                    <img src={photo} alt={`Foto About ${i + 1}`} />
                    <button
                      type="button"
                      className="btn btn--small btn--ghost"
                      onClick={() =>
                        updateSection('about', {
                          photos: data.about.photos.filter((_, j) => j !== i),
                        })
                      }
                    >
                      Hapus
                    </button>
                  </div>
                ))}
              </div>
              <PhotoUpload
                label="Tambah foto ke galeri"
                current=""
                onUploaded={(url) =>
                  updateSection('about', { photos: [...data.about.photos, url] })
                }
                onRemove={() => {}}
              />
            </div>
          </section>
        )}

        {/* ---------- EXPERIENCE ---------- */}
        {tab === 'experience' && (
          <section className="admin__panel">
            <h2>Experience</h2>
            <div className="admin__list">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="admin__list-item">
                  <div>
                    <strong>{exp.role}</strong>
                    <span>
                      {exp.company} · {exp.period}
                    </span>
                  </div>
                  <div className="admin__list-actions">
                    <button
                      type="button"
                      className="btn btn--small btn--outline"
                      onClick={() => setEditingExp({ ...exp, points: [...exp.points] })}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn--small btn--danger"
                      onClick={() => {
                        if (window.confirm(`Hapus experience di ${exp.company}?`)) {
                          setData({
                            ...data,
                            experiences: data.experiences.filter((e) => e.id !== exp.id),
                          })
                          flash('Experience dihapus.')
                        }
                      }}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn--accent"
              onClick={() => setEditingExp(emptyExperience())}
            >
              + Tambah Experience
            </button>

            {editingExp && (
              <div className="admin__editor">
                <h3>{data.experiences.some((e) => e.id === editingExp.id) ? 'Edit' : 'Tambah'} Experience</h3>
                <Field label="Perusahaan" value={editingExp.company} onChange={(v) => setEditingExp({ ...editingExp, company: v })} />
                <Field label="Jabatan" value={editingExp.role} onChange={(v) => setEditingExp({ ...editingExp, role: v })} />
                <Field label="Divisi" value={editingExp.division} onChange={(v) => setEditingExp({ ...editingExp, division: v })} />
                <Field label="Periode" value={editingExp.period} onChange={(v) => setEditingExp({ ...editingExp, period: v })} placeholder="contoh: 2025–2026" />
                <Field label="Lokasi" value={editingExp.location} onChange={(v) => setEditingExp({ ...editingExp, location: v })} />
                <TextAreaField label="Deskripsi singkat" value={editingExp.description} onChange={(v) => setEditingExp({ ...editingExp, description: v })} />
                <TextAreaField
                  label="Poin-poin pencapaian (satu per baris)"
                  rows={5}
                  value={editingExp.points.join('\n')}
                  onChange={(v) =>
                    setEditingExp({
                      ...editingExp,
                      points: v.split('\n').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                />
                <div className="admin__editor-actions">
                  <button type="button" className="btn btn--accent" onClick={saveExperience}>
                    Simpan
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={() => setEditingExp(null)}>
                    Batal
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ---------- PROJECTS ---------- */}
        {tab === 'projects' && (
          <section className="admin__panel">
            <h2>Projects</h2>
            <div className="admin__list">
              {data.projects.map((proj) => (
                <div key={proj.id} className="admin__list-item">
                  <div>
                    <strong>{proj.title}</strong>
                    <span>{proj.tech.join(', ')}</span>
                  </div>
                  <div className="admin__list-actions">
                    <button
                      type="button"
                      className="btn btn--small btn--outline"
                      onClick={() => setEditingProj({ ...proj, tech: [...proj.tech] })}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn--small btn--danger"
                      onClick={() => {
                        if (window.confirm(`Hapus project "${proj.title}"?`)) {
                          setData({
                            ...data,
                            projects: data.projects.filter((p) => p.id !== proj.id),
                          })
                          flash('Project dihapus.')
                        }
                      }}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn--accent"
              onClick={() => setEditingProj(emptyProject())}
            >
              + Tambah Project
            </button>

            {editingProj && (
              <div className="admin__editor">
                <h3>{data.projects.some((p) => p.id === editingProj.id) ? 'Edit' : 'Tambah'} Project</h3>
                <Field label="Judul" value={editingProj.title} onChange={(v) => setEditingProj({ ...editingProj, title: v })} />
                <TextAreaField label="Deskripsi" value={editingProj.description} onChange={(v) => setEditingProj({ ...editingProj, description: v })} />
                <Field
                  label="Teknologi (pisahkan dengan koma)"
                  value={editingProj.tech.join(', ')}
                  onChange={(v) =>
                    setEditingProj({
                      ...editingProj,
                      tech: v.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  placeholder="React, Node.js, MySQL"
                />
                <Field label="Link (opsional)" value={editingProj.link} onChange={(v) => setEditingProj({ ...editingProj, link: v })} placeholder="https://github.com/..." />
                <Field label="Sumber / keterangan (opsional)" value={editingProj.source} onChange={(v) => setEditingProj({ ...editingProj, source: v })} />
                <div className="admin__editor-actions">
                  <button type="button" className="btn btn--accent" onClick={saveProject}>
                    Simpan
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={() => setEditingProj(null)}>
                    Batal
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ---------- SKILLS ---------- */}
        {tab === 'skills' && (
          <section className="admin__panel">
            <h2>My Skills</h2>
            {data.skills.map((group) => (
              <div key={group.id} className="admin__skill-group">
                <div className="admin__skill-head">
                  <strong>{group.category}</strong>
                  <button
                    type="button"
                    className="btn btn--small btn--danger"
                    onClick={() => {
                      if (window.confirm(`Hapus kategori "${group.category}"?`)) {
                        setData({
                          ...data,
                          skills: data.skills.filter((s) => s.id !== group.id),
                        })
                        flash('Kategori skill dihapus.')
                      }
                    }}
                  >
                    Hapus Kategori
                  </button>
                </div>
                <TextAreaField
                  label="Skill (pisahkan dengan koma)"
                  rows={2}
                  value={group.items.join(', ')}
                  onChange={(v) =>
                    setData({
                      ...data,
                      skills: data.skills.map((s) =>
                        s.id === group.id
                          ? {
                              ...s,
                              items: v.split(',').map((x) => x.trim()).filter(Boolean),
                            }
                          : s,
                      ),
                    })
                  }
                />
              </div>
            ))}
            <div className="admin__editor">
              <h3>Tambah Kategori Skill</h3>
              <Field
                label="Nama kategori"
                value={newSkillCat}
                onChange={setNewSkillCat}
                placeholder="contoh: DevOps"
              />
              <Field
                label="Skill (pisahkan dengan koma)"
                value={newSkillItems}
                onChange={setNewSkillItems}
                placeholder="Docker, CI/CD, AWS"
              />
              <button type="button" className="btn btn--accent" onClick={addSkillGroup}>
                Tambah Kategori
              </button>
            </div>
          </section>
        )}

        {/* ---------- CONTACT ---------- */}
        {tab === 'contact' && (
          <section className="admin__panel">
            <h2>Contact</h2>
            <Field
              label="Email"
              type="email"
              value={data.contact.email}
              onChange={(v) => updateSection('contact', { email: v })}
            />
            <Field
              label="Telepon / WhatsApp"
              value={data.contact.phone}
              onChange={(v) => updateSection('contact', { phone: v })}
            />
            <Field
              label="LinkedIn URL"
              value={data.contact.linkedin}
              onChange={(v) => updateSection('contact', { linkedin: v })}
            />
            <Field
              label="Label LinkedIn"
              value={data.contact.linkedinLabel}
              onChange={(v) => updateSection('contact', { linkedinLabel: v })}
            />
            <Field
              label="Lokasi"
              value={data.contact.location}
              onChange={(v) => updateSection('contact', { location: v })}
            />
            <TextAreaField
              label="Ketersediaan"
              value={data.contact.availability}
              onChange={(v) => updateSection('contact', { availability: v })}
            />
          </section>
        )}

        {/* ---------- SECURITY ---------- */}
        {tab === 'security' && (
          <section className="admin__panel">
            <h2>Keamanan — Ubah Kredensial Login</h2>
            <p className="admin__hint">
              Kredensial disimpan di localStorage browser ini. Setelah diubah, gunakan
              username &amp; password baru untuk login berikutnya.
            </p>
            <form onSubmit={handlePassword}>
              <Field
                label="Username"
                value={pwForm.username}
                onChange={(v) => setPwForm({ ...pwForm, username: v })}
              />
              <Field
                label="Password baru (min. 6 karakter)"
                type="password"
                value={pwForm.password}
                onChange={(v) => setPwForm({ ...pwForm, password: v })}
              />
              <button type="submit" className="btn btn--accent">
                Simpan Kredensial Baru
              </button>
            </form>
            <hr className="admin__divider" />
            <h3>Reset Konten</h3>
            <p className="admin__hint">
              Kembalikan seluruh isi portfolio ke data awal dari CV. Tindakan ini tidak dapat
              dibatalkan.
            </p>
            <button type="button" className="btn btn--danger" onClick={handleReset}>
              Reset ke Data Awal
            </button>
          </section>
        )}
      </div>
    </div>
  )
}
