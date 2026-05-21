// ============================================
// FICHIER : src/components/Services/Services.jsx
// ROLE : Section Services — layout mobile corrigé.
// Photo yvap4.png header. Cards réorganisées
// pour mobile avec svc-header-row et svc-card-grid.
// ============================================

import { useEffect, useRef } from 'react'
import { Ruler, CalendarHeart, Layers } from 'lucide-react'
import './Services.css'

const services = [
  {
    icon: Ruler, number:'01', title:'Création sur mesure', subtitle:'Homme & Femme',
    desc:"Votre vêtement commence par une conversation. Nous prenons le temps de comprendre votre style, votre silhouette et vos envies. De là naît une pièce unique, coupée et cousue à la main, qui vous ressemble parfaitement.",
    details:['Consultation personnalisée','Patronage sur mesure','Choix des tissus et matières','Essayages et ajustements','Livraison de la pièce finale'],
  },
  {
    icon: CalendarHeart, number:'02', title:'Stylisme événementiel', subtitle:'Mariages · Cérémonies · Shootings',
    desc:"Chaque grand moment mérite une tenue à sa hauteur. Que ce soit pour un mariage, une cérémonie traditionnelle ou un shooting photo, nous créons la tenue qui marquera les esprits et restera gravée dans vos souvenirs.",
    details:['Conseil en image et style','Tenues de mariage sur mesure','Cérémonies traditionnelles','Shooting photo et vidéo','Coordination de l\'image globale'],
  },
  {
    icon: Layers, number:'03', title:'Collections personnalisées', subtitle:'Pour marques & créateurs',
    desc:"Vous avez une idée, une vision, un univers à exprimer — nous lui donnons vie. De la conception des modèles à la réalisation des pièces, nous accompagnons les marques et les créateurs dans le développement de leurs collections.",
    details:['Développement du concept créatif','Design et création des patrons','Production artisanale des pièces','Identité visuelle de la collection','Suivi complet du projet'],
  },
]

export default function Services() {
  const photoRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const o = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view') }), { threshold:0.1 })
    if(photoRef.current) o.observe(photoRef.current)
    return () => o.disconnect()
  }, [])

  useEffect(() => {
    const o = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view') }), { threshold:0.1 })
    cardsRef.current?.querySelectorAll('.reveal-s').forEach(el => o.observe(el))
    return () => o.disconnect()
  }, [])

  return (
    <section className="services" id="services">

      {/* PHOTO HEADER */}
      <div className="services-hero" ref={photoRef}>
        <img src="/images/yvap5.png" alt="Yva Vogue Services" className="services-photo"
          onError={(e) => { e.target.style.display='none' }}/>
        <div className="services-photo-overlay"/>
        <div className="services-fade-bottom"/>
        <div className="services-hero-content">
          <p className="svc-label"><span className="or-line"/>✦ Services</p>
          <h2 className="svc-title">Ce que nous<br/><em>créons ensemble.</em></h2>
          <div className="svc-rule"><span/><span className="s-diamond">✦</span><span/></div>
        </div>
      </div>

      {/* CARDS */}
      <div className="services-body" ref={cardsRef}>
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div className="service-card reveal-s" key={service.title} style={{ transitionDelay:`${0.1+index*0.15}s` }}>
                  <div className="service-card-grid">

                    {/* NUMÉRO + ICÔNE (groupés sur mobile) */}
                    <div className="svc-header-row">
                      <div className="svc-number">{service.number}</div>
                      <div className="svc-icon"><Icon size={24} strokeWidth={1.3}/></div>
                    </div>

                    {/* CONTENU */}
                    <div className="svc-content">
                      <h3 className="svc-card-title">{service.title}</h3>
                      <p className="svc-subtitle">{service.subtitle}</p>
                      <div className="svc-line"/>
                      <p className="svc-desc">{service.desc}</p>
                    </div>

                    {/* DÉTAILS */}
                    <ul className="svc-details">
                      {service.details.map(detail => (
                        <li key={detail}><span className="detail-dot"/>{detail}</li>
                      ))}
                    </ul>

                  </div>
                  <div className="svc-bar"/>
                  <div className="svc-hover-bg"/>
                </div>
              )
            })}
          </div>

          {/* CTA */}
          <div className="services-cta reveal-s" style={{ transitionDelay:'0.5s' }}>
            <p className="cta-phrase"> Prête à créer quelque chose d'exceptionnel ?</p>
            <a href="#contact" className="cta-btn-premium">
              <span className="btn-text">✦ Démarrer un projet</span>
              <span className="btn-icon">→</span>
              <div className="btn-shine"/>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}