import { useState, useEffect } from 'react'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'El bar' },
  { href: '#ambiente', label: 'Servicios' },
  { href: '#ruta', label: 'La ruta' },
  { href: '#carta', label: 'Carta' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => {
    setOpen(false)
  }

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#inicio" className="nav-logo" onClick={close}>
        <span className="nav-logo-r">R</span>
        <span className="nav-logo-40">40</span>
      </a>

      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} onClick={close}>{label}</a>
          </li>
        ))}
      </ul>

      <button
        className={`nav-toggle${open ? ' active' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-label="Menú de navegación"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}
