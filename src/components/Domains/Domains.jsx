// ============================================
// FICHIER : src/components/Domains/Domains.jsx
// ROLE : Section "Domaines de création".
// Photo yvap1.jpeg en fond du haut (même style Vision/Services).
// ============================================

import { useEffect, useRef } from 'react'
import { Crown, Sparkles, Gem } from 'lucide-react'
import './Domains.css'

const domains = [
  {
    icon: Crown, number:'01', title:'Haute Couture', subtitle:"✦L'exception faite vêtement",
    desc:"La haute couture, c'est l'art de créer une pièce unique, pensée et réalisée entièrement pour vous. Chaque modèle naît d'une consultation personnalisée, d'un patronage précis et d'un travail de confection soigné, du premier croquis au dernier point.",
    tags:['Sur mesure','Pièce unique','Artisanal'],
  },
  {
    icon: Sparkles, number:'02', title:'Prêt-à-porter', subtitle:"✦L'élégance du quotidien",
    desc:"Des tenues prêtes à être portées, conçues pour s'adapter à votre style et à votre quotidien. Chaque pièce est pensée pour allier confort, tendance et personnalité, afin que vous vous sentiez élégant à chaque instant, sans effort.",
    tags:['Collection','Style moderne','Accessible'],
  },
  {
    icon: Gem, number:'03', title:'Couture Traditionnelle', subtitle:"✦L'héritage réinventé",
    desc:"Une façon de célébrer nos racines africaines à travers le vêtement. Les tenues traditionnelles sont revisitées avec une touche contemporaine : des tissus authentiques, des coupes modernes, pour des occasions qui méritent d'être marquées avec élégance.",
    tags:['Cérémonie','Culturel','Revisité'],
  },
]

export default function Domains() {
  const photoRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const o1 = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view') }), { threshold:0.1 })
    if(photoRef.current) o1.observe(photoRef.current)
    return () => o1.disconnect()
  }, [])

  useEffect(() => {
    const o2 = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view') }), { threshold:0.12 })
    cardsRef.current?.querySelectorAll('.reveal-d').forEach(el => o2.observe(el))
    return () => o2.disconnect()
  }, [])

  return (
    <section className="domains" id="domains">

      {/* PHOTO HEADER */}
      <div className="domains-hero" ref={photoRef}>
        <img src="/images/yvap1.png" alt="Yva Vogue Domaines" className="domains-photo"
          onError={(e)=>{ e.target.style.display='none' }}/>
        <div className="domains-overlay"/>
        <div className="domains-fade-bottom"/>
        <div className="domains-hero-content">
          <p className="dom-label"><span className="or-line"/>✦ Domaines de création</p>
          <h2 className="dom-title">Trois univers,<br/><em>une seule vision.</em></h2>
          <div className="dom-rule"><span/><span className="d-diamond">◆</span><span/></div>
        </div>
      </div>

      {/* CARTES */}
      <div className="domains-body" ref={cardsRef}>
        <div className="container">
          <div className="domains-grid">
            {domains.map((domain, index) => {
              const Icon = domain.icon
              return (
                <div className="domain-card reveal-d" key={domain.title} style={{ transitionDelay:`${0.1+index*0.15}s` }}>
                  <span className="domain-number">{domain.number}</span>
                  <div className="domain-icon"><Icon size={32} strokeWidth={1}/></div>
                  <div className="domain-content">
                    <h3 className="domain-title">{domain.title}</h3>
                    <p className="domain-subtitle">{domain.subtitle}</p>
                    <div className="domain-line"/>
                    <p className="domain-desc">{domain.desc}</p>
                    <div className="domain-tags">
                      {domain.tags.map(tag => <span key={tag} className="domain-tag">{tag}</span>)}
                    </div>
                  </div>
                  <div className="domain-overlay"/>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}