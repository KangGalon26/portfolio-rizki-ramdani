import { useEffect, useRef, useState } from 'react'

/**
 * Photo with a scroll-triggered reveal animation:
 * starts at opacity 0, translateY(24px), scale(.96) and animates in when
 * it enters the viewport (IntersectionObserver), then gently floats.
 * Falls back to an elegant "RR" initials avatar when no photo is set —
 * never a broken image.
 */
export default function PhotoReveal({
  src,
  alt = 'Foto Rizki Ramdani',
  initials = 'RR',
  className = '',
  imgClassName = '',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`photo-reveal ${visible ? 'photo-reveal--visible' : ''} ${className}`}
    >
      <div className="photo-reveal__frame">
        {src ? (
          <img src={src} alt={alt} className={`photo-reveal__img ${imgClassName}`} />
        ) : (
          <div className="photo-reveal__placeholder" aria-label={alt}>
            <span>{initials}</span>
          </div>
        )}
      </div>
    </div>
  )
}
