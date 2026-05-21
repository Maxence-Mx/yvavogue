// ============================================
// FICHIER : src/components/Navbar/Navbar.jsx
// ROLE : Barre de navigation FIXE permanente.
// Logo image (logo.png), liens avec icônes modernes,
// menu mobile ultra-moderne avec panneau latéral animé.
// La navbar reste toujours visible, fond foncé au scroll.
// ============================================

import { useState, useEffect } from 'react'
import { X, User, Eye, Sparkles, Briefcase, MapPin, Mail } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { label: 'À propos',    href: '#about',    icon: User },
  { label: 'Vision',      href: '#vision',   icon: Eye },
  { label: 'Créations',   href: '#gallery',  icon: Sparkles },
  { label: 'Services',    href: '#services', icon: Briefcase },
  { label: 'Localisation',href: '#location', icon: MapPin },
  { label: 'Contact',     href: '#contact',  icon: Mail },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">

          {/* LOGO */}
          <a href="#hero" className="navbar-logo" onClick={closeMenu}>
            <img src="/images/logo.png" alt="Yva Vogue" className="logo-img"
              onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
            />
            <span className="logo-fallback">
              <span className="logo-yva">YVA</span>
              <span className="logo-vogue">VOGUE</span>
            </span>
          </a>

          {/* LIENS DESKTOP */}
          <ul className="navbar-links">
            {navLinks.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a href={href} className="nav-link">
                  <Icon size={11} strokeWidth={1.5} />
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA DESKTOP */}
          <a href="#contact" className="navbar-cta">
            <span>Prendre contact</span>
            <div className="cta-glow" />
          </a>

          {/* BURGER ANIMÉ */}
          <button
            className={`burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>

        </div>
      </nav>

      {/* OVERLAY */}
      <div className={`mobile-overlay ${menuOpen ? 'open' : ''}`} onClick={closeMenu} />

      {/* PANNEAU LATÉRAL */}
      <aside className={`mobile-panel ${menuOpen ? 'open' : ''}`}>

        <div className="panel-head">
          <img src="/images/logo.png" alt="Yva Vogue" className="panel-logo"
            onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
          />
          <span className="logo-fallback panel-logo-text">
            <span className="logo-yva">YVA</span>
            <span className="logo-vogue">VOGUE</span>
          </span>
          <button className="panel-close" onClick={closeMenu}>
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="panel-divider" />

        <ul className="panel-links">
          {navLinks.map(({ label, href, icon: Icon }, i) => (
            <li key={href} className={`panel-item ${menuOpen ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.08 + i * 0.07}s` }}>
              <a href={href} className="panel-link" onClick={closeMenu}>
                <div className="panel-icon">
                  <Icon size={15} strokeWidth={1.5} />
                </div>
                <span className="panel-label">{label}</span>
                <span className="panel-arrow">✦</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="panel-bottom">
          <a href="#contact" className="panel-cta" onClick={closeMenu}>
          ✦ Démarrer un projet
          </a>
          <p className="panel-slogan">L'élégance sur mesure.</p>
        </div>

      </aside>
    </>
  )
}