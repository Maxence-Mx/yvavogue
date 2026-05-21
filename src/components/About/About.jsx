// ============================================
// FICHIER : src/components/About/About.jsx
// ROLE : Section "À propos" de Yva Vogue.
// Photo professionnelle yvap2.jpeg dans le cadre
// principal avec coins dorés modernes.
// Badge bas remplacé par logo2.png.
// Layout éditorial deux colonnes.
// ============================================

import { useEffect, useRef } from 'react'
import './About.css'

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
        })
      },
      { threshold: 0.15 }
    )
    const elements = sectionRef.current?.querySelectorAll('.reveal')
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-inner">

          {/* COLONNE GAUCHE — TEXTE */}
          <div className="about-text">

            <p className="section-label reveal">
              <span className="or-line" />
              ✦ À propos
            </p>

            <h2 className="section-title about-title reveal">
              L'art de créer<br />
              <em>des silhouettes</em><br />
              intemporelles.
            </h2>

            <div className="divider-or reveal" />

            <p className="about-bio reveal">
              Styliste-modéliste formée durant deux années professionnelles
              à l'école <strong>Style Tahiti</strong>, Yva Vogue maîtrise
              le patronage, la coupe technique et la confection artisanale
              de pièces uniques.
            </p>

            <p className="about-bio reveal">
              Son univers créatif fusionne héritage culturel, art contemporain
              et esthétique moderne pour donner naissance à des silhouettes
              intemporelles.
            </p>

            {/* STATS */}
            <div className="about-stats reveal">
              <div className="stat">
                <span className="stat-number">2+</span>
                <span className="stat-label">Années de formation</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Domaines de création</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-number">∞</span>
                <span className="stat-label">Créations sur mesure</span>
              </div>
            </div>

          </div>

          {/* COLONNE DROITE — VISUEL */}
          <div className="about-visual reveal">

            {/* CADRE PHOTO PRINCIPAL */}
            <div className="about-frame">

              {/* COINS DÉCORATIFS */}
              <div className="corner corner-tl" />
              <div className="corner corner-tr" />
              <div className="corner corner-bl" />
              <div className="corner corner-br" />

              {/* LIGNE SCAN ANIMÉE */}
              <div className="frame-scan" />

              {/* PHOTO */}
              <div className="frame-photo">
                <img
                  src="/images/yvap2.png"
                  alt="Yva Vogue — Photo professionnelle"
                  className="about-photo"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                {/* Fallback */}
                <div className="photo-fallback">
                  <span>YV</span>
                </div>

                {/* OVERLAY DÉGRADÉ BAS */}
                <div className="photo-gradient" />
              </div>

              {/* ÉTIQUETTE LATÉRALE */}
              <div className="frame-label">
                <span>Styliste · Modéliste</span>
              </div>

            </div>

            {/* BADGE LOGO EN BAS */}
            <div className="about-badge">
              <div className="badge-inner">
                <img
                  src="/images/logo.png"
                  alt="Style Tahiti"
                  className="badge-logo"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                {/* Fallback si logo2.png absent */}
                <div className="badge-fallback">
                  <span className="badge-text">Style</span>
                  <span className="badge-sub">Tahiti · Formée</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}