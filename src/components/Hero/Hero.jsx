// ============================================
// FICHIER : src/components/Hero/Hero.jsx
// ROLE : Section d'accueil plein écran (100vh).
// Photo de fond yvap1.png, "YVA VOGUE" sur une
// ligne, slogan visible, bouton CTA moderne,
// overlay dégradé élégant pour lisibilité texte.
// ============================================

import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  const titleRef = useRef(null)

  useEffect(() => {
    const letters = titleRef.current?.querySelectorAll('.letter')
    letters?.forEach((letter, i) => {
      setTimeout(() => letter.classList.add('visible'), 200 + i * 70)
    })
  }, [])

  const name = "YVA VOGUE".split('')

  return (
    <section className="hero" id="hero">

      {/* PHOTO DE FOND */}
      <div className="hero-bg">
        <img
          src="/images/yvap4.png"
          alt="Yva Vogue"
          className="hero-photo"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="hero-overlay" />
      </div>

      {/* GRAIN */}
      <div className="hero-grain" />

      {/* LIGNES LATÉRALES */}
      <div className="hero-line left" />
      <div className="hero-line right" />

      {/* BADGE TOP */}
      <div className="hero-badge fade-up d1">
        <span className="badge-dot" />
        Styliste · Modéliste · Lomé, Togo
        <span className="badge-dot" />
      </div>

      {/* CONTENU */}
      <div className="hero-content">

        {/* TITRE SUR UNE LIGNE */}
        <h1 className="hero-title" ref={titleRef}>
          {name.map((char, i) => (
            <span key={i} className={`letter ${char === ' ' ? 'space' : ''}`}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* LIGNE OR */}
        <div className="hero-rule fade-up d2">
          <span /><span className="diamond">✦</span><span />
        </div>

        {/* SLOGAN */}
        <p className="hero-slogan fade-up d3">
          "L'élégance sur mesure, par Yva Vogue."
        </p>

        {/* CTA */}
        <a href="#gallery" className="hero-cta fade-up d4">
          <span>✦ Découvrir les créations</span>
          <div className="hero-cta-icon">
            <ArrowRight size={16} strokeWidth={1.5} />
          </div>
          <div className="hero-cta-bg" />
        </a>

      </div>

      {/* SCROLL */}
      <a href="#about" className="hero-scroll fade-up d5">
        <ArrowDown size={16} strokeWidth={1.5} />
        <span>Défiler</span>
      </a>

      {/* NUMÉRO SECTION */}
      <span className="hero-num">01 / 08</span>

    </section>
  )
}