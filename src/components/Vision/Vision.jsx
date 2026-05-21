// ============================================
// FICHIER : src/components/Vision/Vision.jsx
// ROLE : Section "Vision & Valeurs".
// Photo yvap3.png en haut couvrant le titre,
// texte bien visible sur la photo avec overlay,
// fondu vers le bas qui reprend la couleur beige.
// Espace entre le header photo et les cartes.
// Cartes de valeurs modernes avec hover premium.
// ============================================

import { useEffect, useRef } from 'react'
import { Fingerprint, Zap, BookOpen, Leaf, Scissors } from 'lucide-react'
import './Vision.css'

const values = [
  {
    icon: Fingerprint,
    number: '01',
    title: 'Authenticité',
    desc: "Chaque pièce porte une signature unique, née d'un dialogue sincère entre la styliste et sa clientèle.",
  },
  {
    icon: Zap,
    number: '02',
    title: 'Modernité',
    desc: "Des silhouettes ancrées dans le présent, qui dialoguent avec les tendances sans jamais s'y soumettre.",
  },
  {
    icon: BookOpen,
    number: '03',
    title: 'Héritage',
    desc: "L'art vestimentaire africain revisité avec respect, mêlant traditions culturelles et vision contemporaine.",
  },
  {
    icon: Leaf,
    number: '04',
    title: 'Durabilité',
    desc: "Des créations pensées pour durer, confectionnées avec des matières nobles sélectionnées avec soin.",
  },
  {
    icon: Scissors,
    number: '05',
    title: 'Artisanat',
    desc: "La maîtrise du patronage et de la coupe technique au service de pièces taillées avec une précision absolue.",
  },
]

export default function Vision() {
  const sectionRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px',
      }
    )
  
    // Observer les cards (.reveal-v)
    const cardElements = cardsRef.current?.querySelectorAll('.reveal-v')
    cardElements?.forEach((el) => observer.observe(el))
  
    // Observer le hero (.vision-hero)
    const heroEl = document.querySelector('.vision-hero')
    if (heroEl) observer.observe(heroEl)
  
    return () => observer.disconnect()
  }, [])

  return (
    <section className="vision" id="vision" ref={sectionRef}>

      {/* BLOC PHOTO HEADER */}
      <div className="vision-hero">
        {/* PHOTO */}
        <img
          src="/images/yvap3.png"
          alt="Yva Vogue Vision"
          className="vision-photo"
          onError={(e) => { e.target.style.display = 'none' }}
        />

        {/* OVERLAY POUR LISIBILITÉ */}
        <div className="vision-photo-overlay" />

        {/* FONDU BAS VERS BEIGE */}
        <div className="vision-fade-bottom" />

        {/* TEXTE SUR LA PHOTO */}
        <div className="vision-hero-content">
          <p className="vision-label">
            <span className="or-line" />
            ✦ Vision & Valeurs
          </p>
          <h2 className="vision-title">
            Ce qui guide<br />
            <em>chaque création.</em>
          </h2>
          <div className="vision-rule">
            <span /><span className="v-diamond">✦</span><span />
          </div>
        </div>
      </div>

      {/* ESPACE + CARTES */}
      <div className="vision-cards-section" ref={cardsRef}>
        <div className="container">
          <div className="vision-grid">
            {values.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  className="vision-card reveal-v"
                  key={item.title}
                  style={{ transitionDelay: `${0.08 + index * 0.1}s` }}
                >
                  {/* NUMÉRO */}
                  <span className="card-num">{item.number}</span>

                  {/* ICÔNE */}
                  <div className="card-icon-wrap">
                    <Icon size={24} strokeWidth={1.3} />
                  </div>

                  {/* CONTENU */}
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-desc">{item.desc}</p>

                  {/* BARRE BAS */}
                  <div className="card-bar" />

                  {/* FOND HOVER */}
                  <div className="card-hover-bg" />
                </div>
              )
            })}
          </div>
        </div>
      </div>

    </section>
  )
}