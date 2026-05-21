// ============================================
// FICHIER : src/components/Location/Location.jsx
// ROLE : Section "Localisation" de Yva Vogue.
// Carte Google Maps intégrée.
// Lien WhatsApp réel : wa.me/+22870061009
// Coordonnées GPS supprimées.
// ============================================

import { useEffect, useRef } from 'react'
import { MapPin, Clock, Phone, Navigation } from 'lucide-react'
import './Location.css'

export default function Location() {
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
    const elements = sectionRef.current?.querySelectorAll('.reveal-l')
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const mapsUrl   = 'https://www.google.com/maps/dir/?api=1&destination=6.223722,1.172222'
  const embedUrl  = 'https://maps.google.com/maps?q=6.223722,1.172222&z=15&output=embed'
  const whatsappMsg = encodeURIComponent("Bonjour Yva Vogue,\n\nJe vous contacte suite à la visite de votre portfolio et je souhaiterais obtenir des informations sur vos créations et services.")

  return (
    <section className="location" id="location" ref={sectionRef}>
      <div className="container">

        <div className="location-header reveal-l">
          <p className="section-label">
            <span className="or-line" />
            ✦ Localisation
          </p>
          <h2 className="section-title">
            Nous trouver<br />
            <em>à Lomé.</em>
          </h2>
          <div className="divider-or" />
        </div>

        <div className="location-inner">

          {/* INFOS */}
          <div className="location-info reveal-l">

            <div className="info-block">
              <div className="info-icon"><MapPin size={18} strokeWidth={1.5} color="var(--or)" /></div>
              <div className="info-text">
                <span className="info-label">Adresse</span>
                <span className="info-value">Agoè-Télésou</span>
                <span className="info-value">Lomé, Togo</span>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon"><Clock size={18} strokeWidth={1.5} color="var(--or)" /></div>
              <div className="info-text">
                <span className="info-label">Disponibilité</span>
                <span className="info-value">Lundi — Samedi</span>
                <span className="info-value">8h00 – 18h00 · Sur rendez-vous</span>
              </div>
            </div>

            <div className="info-block">
              <div className="info-icon"><Phone size={18} strokeWidth={1.5} color="var(--or)" /></div>
              <div className="info-text">
                <span className="info-label">Contact rapide</span>
                <a
                  href={`https://wa.me/+22870061009?text=${whatsappMsg}`}
                  className="info-value info-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +228 70 06 10 09
                </a>
                <span className="info-value" style={{ fontSize: '0.72rem', opacity: 0.5 }}>
                  Appel / WhatsApp
                </span>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-btn"
            >
              <Navigation size={14} strokeWidth={1.5} />
              Obtenir l'itinéraire
            </a>

          </div>

          {/* CARTE */}
          <div className="location-map reveal-l">
            <div className="map-frame">
              <div className="map-corner map-corner-tl" />
              <div className="map-corner map-corner-br" />
              <iframe
                src={embedUrl}
                title="Localisation Yva Vogue — Agoè-Télésou, Lomé"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}