import { useEffect, useState } from 'react'
import { navLinks } from '../data/content.js'
import logoUrl from '../assets/noventrix-logo.png'
import './Navbar.css'

const MOBILE_BREAKPOINT = 1080

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Solid backdrop once the page leaves the top.
  useEffect(() => {
    let frame = 0

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 30)
        frame = 0
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  // Lock the page behind the open menu, and close it on Escape.
  useEffect(() => {
    if (!menuOpen) return

    document.body.classList.add('is-locked')

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`navbar${scrolled || menuOpen ? ' navbar--solid' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="logo" onClick={closeMenu} aria-label="Noventrix Solutions — home">
          <img src={logoUrl} alt="Noventrix Solutions" className="logo__img" width="891" height="160" />
        </a>

        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn--primary nav-cta">
          Talk to an Enterprise Architect
        </a>

        <button
          type="button"
          className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav className="mobile-menu__links" aria-label="Mobile">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn--primary mobile-menu__cta" onClick={closeMenu}>
          Talk to an Enterprise Architect
        </a>
      </div>

      {menuOpen && <button className="menu-scrim" aria-hidden="true" tabIndex={-1} onClick={closeMenu} />}
    </header>
  )
}
