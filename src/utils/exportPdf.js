import { jsPDF } from 'jspdf'

/**
 * Export the whole portfolio as a slide-deck PDF (landscape A4).
 *
 * Slide layout — dynamic from the current data (edits included):
 *   1. Cover      — name, title, contact
 *   2. About      — bio + education + organisations
 *   3..N  One slide per Experience item
 *   N+1..M One slide per Project item
 *   M+1. Skills   — grouped badge lists
 *   M+2. Contact / closing
 *
 * Total slides = 4 + experiences.length + projects.length.
 * Drawn with jsPDF text/shapes only (no html2canvas) in the site palette:
 * navy #2C3E50, accent red #E74C3C, light grey #F5F5F5.
 */

const NAVY = [44, 62, 80]
const RED = [231, 76, 60]
const GREY = [245, 245, 245]
const DARK = [51, 51, 51]
const MUTED = [110, 118, 128]
const WHITE = [255, 255, 255]

const PAGE_W = 297 // A4 landscape, mm
const PAGE_H = 210
const MARGIN = 20
const CONTENT_W = PAGE_W - MARGIN * 2

function hexToRgb(hex) {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

function initials(name) {
  return (name || 'RR')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
}

function slideChrome(doc, title, kicker, pageNo, total) {
  doc.setFillColor(...GREY)
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F')
  // Top accent bar
  doc.setFillColor(...RED)
  doc.rect(0, 0, PAGE_W, 3, 'F')
  // Header
  doc.setTextColor(...NAVY)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.text(kicker.toUpperCase(), MARGIN, 18)
  doc.setFillColor(...RED)
  doc.rect(MARGIN, 22, 14, 1.2, 'F')
  doc.setFontSize(24)
  doc.text(title, MARGIN, 36, { maxWidth: CONTENT_W })
  // Footer
  doc.setTextColor(...MUTED)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.text('Rizki Ramdani — Portfolio', MARGIN, PAGE_H - 10)
  doc.text(`${pageNo} / ${total}`, PAGE_W - MARGIN, PAGE_H - 10, { align: 'right' })
}

function bullet(doc, text, x, y, maxWidth) {
  doc.setFillColor(...RED)
  doc.circle(x + 1.5, y - 1.5, 1, 'F')
  doc.setTextColor(...DARK)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(11)
  return doc.splitTextToSize(text, maxWidth - 8)
}

function wrapText(doc, text, x, y, maxWidth, fontSize = 11, color = DARK) {
  doc.setTextColor(...color)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(fontSize)
  const lines = doc.splitTextToSize(text || '', maxWidth)
  doc.text(lines, x, y)
  return y + lines.length * (fontSize * 0.55)
}

function addPhoto(doc, photo, x, y, w, h) {
  if (!photo) return false
  try {
    const format = photo.startsWith('data:image/png') ? 'PNG' : 'JPEG'
    doc.addImage(photo, format, x, y, w, h)
    doc.setDrawColor(...RED)
    doc.setLineWidth(1)
    doc.rect(x, y, w, h)
    return true
  } catch {
    return false
  }
}

export function slideCount(data) {
  return 4 + (data.experiences?.length || 0) + (data.projects?.length || 0)
}

export function exportPortfolioPdf(data) {
  const total = slideCount(data)
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  let page = 1

  // ---------- Slide 1 — Cover ----------
  doc.setFillColor(...NAVY)
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F')
  doc.setFillColor(...RED)
  doc.rect(0, 0, 8, PAGE_H, 'F')
  const photoShown = addPhoto(doc, data.hero.photo, PAGE_W - 92, 52, 64, 80)
  if (!photoShown) {
    // Initials placeholder — never a broken image.
    doc.setFillColor(...RED)
    doc.circle(PAGE_W - 60, 92, 32, 'F')
    doc.setTextColor(...WHITE)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(28)
    doc.text(initials(data.hero.name), PAGE_W - 60, 100, { align: 'center' })
  }
  doc.setTextColor(...WHITE)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(36)
  doc.text(doc.splitTextToSize(data.hero.name, 180), 24, 78)
  doc.setFillColor(...RED)
  doc.rect(24, 92, 20, 1.5, 'F')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(14)
  doc.setTextColor(200, 210, 220)
  doc.text(doc.splitTextToSize(data.hero.title, 190), 24, 106)
  doc.setFontSize(11)
  doc.text(data.hero.location || '', 24, 150)
  doc.text(data.contact.email, 24, 158)
  doc.text(data.contact.phone, 24, 166)
  doc.text(data.contact.linkedinLabel || data.contact.linkedin, 24, 174)
  doc.setTextColor(...MUTED)
  doc.setFontSize(9)
  doc.text(`1 / ${total}`, PAGE_W - MARGIN, PAGE_H - 10, { align: 'right' })
  page++

  // ---------- Slide 2 — About ----------
  doc.addPage()
  slideChrome(doc, 'About Me', 'Tentang Saya', page, total)
  let y = 56
  y = wrapText(doc, data.about.bio, MARGIN, y, CONTENT_W - 80, 11.5)
  y += 10
  doc.setTextColor(...NAVY)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Pendidikan', MARGIN, y)
  y += 8
  for (const edu of data.about.education || []) {
    doc.setTextColor(...DARK)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.text(`${edu.degree} — ${edu.school}`, MARGIN, y)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...MUTED)
    doc.text(`${edu.period}  ·  ${edu.detail || ''}`, MARGIN, y + 6)
    y += 14
  }
  for (const cert of data.about.certifications || []) {
    doc.setTextColor(...DARK)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    doc.text(`Sertifikat: ${cert.name}`, MARGIN, y)
    y += 8
  }
  y += 4
  doc.setTextColor(...NAVY)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.text('Organisasi', MARGIN, y)
  y += 8
  for (const org of data.about.organisations || []) {
    doc.setTextColor(...DARK)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    doc.text(`${org.role} — ${org.org} (${org.period})`, MARGIN, y)
    y += 8
  }
  // First About photo, if any
  if (data.about.photos?.length) {
    addPhoto(doc, data.about.photos[0], PAGE_W - 88, 56, 68, 85)
  }
  page++

  // ---------- One slide per Experience ----------
  for (const exp of data.experiences || []) {
    doc.addPage()
    slideChrome(doc, exp.role, `${exp.company}  ·  ${exp.period}`, page, total)
    let ey = 56
    doc.setTextColor(...MUTED)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    doc.text(`${exp.division || ''}${exp.location ? '  ·  ' + exp.location : ''}`, MARGIN, ey)
    ey += 10
    ey = wrapText(doc, exp.description || '', MARGIN, ey, CONTENT_W, 12)
    ey += 8
    for (const point of exp.points || []) {
      const lines = bullet(doc, point, MARGIN, ey, CONTENT_W)
      doc.text(lines, MARGIN + 8, ey)
      ey += lines.length * 6.5 + 3
      if (ey > PAGE_H - 24) break
    }
    page++
  }

  // ---------- One slide per Project ----------
  for (const proj of data.projects || []) {
    doc.addPage()
    slideChrome(doc, proj.title, 'Project', page, total)
    let py = 56
    py = wrapText(doc, proj.description || '', MARGIN, py, CONTENT_W, 12)
    py += 10
    doc.setTextColor(...NAVY)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('Teknologi', MARGIN, py)
    py += 8
    // Tech chips
    let cx = MARGIN
    doc.setFontSize(10)
    for (const tech of proj.tech || []) {
      const w = doc.getTextWidth(tech) + 10
      if (cx + w > PAGE_W - MARGIN) {
        cx = MARGIN
        py += 12
      }
      doc.setFillColor(...NAVY)
      doc.roundedRect(cx, py - 5, w, 8, 2, 2, 'F')
      doc.setTextColor(...WHITE)
      doc.setFont('helvetica', 'bold')
      doc.text(tech, cx + 5, py + 1)
      cx += w + 4
    }
    py += 16
    if (proj.link) {
      doc.setTextColor(...RED)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(11)
      doc.textWithLink(proj.link, MARGIN, py, { url: proj.link })
    }
    if (proj.source) {
      doc.setTextColor(...MUTED)
      doc.setFontSize(10)
      doc.text(proj.source, MARGIN, py + 8)
    }
    page++
  }

  // ---------- Skills ----------
  doc.addPage()
  slideChrome(doc, 'My Skills', 'Keahlian', page, total)
  let sy = 56
  for (const group of data.skills || []) {
    doc.setTextColor(...NAVY)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(13)
    doc.text(group.category, MARGIN, sy)
    sy += 9
    let cx = MARGIN
    doc.setFontSize(11)
    for (const item of group.items || []) {
      const w = doc.getTextWidth(item) + 12
      if (cx + w > PAGE_W - MARGIN) {
        cx = MARGIN
        sy += 13
      }
      doc.setFillColor(...GREY)
      doc.setDrawColor(220, 220, 220)
      doc.roundedRect(cx, sy - 5.5, w, 9, 2, 2, 'FD')
      doc.setTextColor(...DARK)
      doc.setFont('helvetica', 'normal')
      doc.text(item, cx + 6, sy + 1)
      cx += w + 5
    }
    sy += 18
    if (sy > PAGE_H - 30) break
  }
  page++

  // ---------- Contact / closing ----------
  doc.addPage()
  slideChrome(doc, 'Contact', 'Hubungi Saya', page, total)
  let cy = 60
  cy = wrapText(
    doc,
    data.contact.availability || 'Terbuka untuk peluang kerja sama.',
    MARGIN,
    cy,
    CONTENT_W,
    13,
    NAVY,
  )
  cy += 12
  const rows = [
    ['Email', data.contact.email],
    ['Telepon / WhatsApp', data.contact.phone],
    ['LinkedIn', data.contact.linkedinLabel || data.contact.linkedin],
    ['Lokasi', data.contact.location],
  ]
  for (const [label, value] of rows) {
    doc.setTextColor(...RED)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text(label, MARGIN, cy)
    doc.setTextColor(...DARK)
    doc.setFont('helvetica', 'normal')
    doc.text(value || '-', MARGIN + 52, cy)
    cy += 12
  }
  cy += 10
  doc.setTextColor(...MUTED)
  doc.setFontSize(11)
  doc.text('Terima kasih — Rizki Ramdani', MARGIN, cy)

  doc.save('Rizki-Ramdani-Portfolio.pdf')
  return total
}
