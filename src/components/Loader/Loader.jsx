// ============================================
// FICHIER : src/components/Loader/Loader.jsx
// ROLE : Loader plein écran 5 secondes.
// Photo yvap3.png sans fond mise en valeur,
// design artistique futuriste, mention
// "Styliste · Modéliste", barre de progression.
// Bloque tout le site jusqu'à sa fin.
// ============================================

import { useEffect, useState } from 'react'
import './Loader.css'

export default function Loader({ onDone }) {
  const [phase, setPhase] = useState('intro') // intro → show → exit

  useEffect(() => {
    // Phase 1 : entrée (0 → 0.6s)
    const t1 = setTimeout(() => setPhase('show'), 600)
    // Phase 2 : sortie commence à 4.2s
    const t2 = setTimeout(() => setPhase('exit'), 4200)
    // Phase 3 : callback fin à 5s
    const t3 = setTimeout(() => onDone?.(), 5000)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <div className={`loader loader-${phase}`} aria-hidden="true">

      {/* FOND NOIR PUR */}
      <div className="loader-bg" />

      {/* GRILLE FUTURISTE EN FOND */}
      <div className="loader-grid" />

      {/* LIGNES HORIZONTALES SCAN */}
      <div className="loader-hline h1" />
      <div className="loader-hline h2" />

      {/* COINS DÉCORATIFS */}
      <div className="lc lc-tl" /><div className="lc lc-tr" />
      <div className="lc lc-bl" /><div className="lc lc-br" />

      {/* LABEL COIN HAUT GAUCHE */}
      <div className="loader-corner-label tl">
        <span>YV</span><span className="lc-dot">◆</span><span>2026</span>
      </div>

      {/* LABEL COIN HAUT DROIT */}
      <div className="loader-corner-label tr">
        <span>LOMÉ · TOGO</span>
      </div>

      {/* ── LAYOUT CENTRAL ── */}
      <div className="loader-center">

        {/* PHOTO MIS EN VALEUR — sans fond, lumineuse */}
        <div className="loader-photo-wrap">
          {/* HALO LUMINEUX DERRIÈRE LA PHOTO */}
          <div className="loader-halo" />
          <div className="loader-halo halo-2" />

          {/* LIGNES LATÉRALES DÉCORATIVES */}
          <div className="photo-deco-line left" />
          <div className="photo-deco-line right" />

          <img
            src="/images/yvap3.png"
            alt="Yva Vogue"
            className="loader-photo"
            onError={(e) => { e.target.style.display = 'none' }}
          />

          {/* REFLET BAS */}
          <div className="loader-photo-reflect" />
        </div>

        {/* TEXTE */}
        <div className="loader-text-block">

          {/* LOGO OU FALLBACK */}
          <div className="loader-logo-area">
            <img
              src="/images/logo.png"
              alt="Yva Vogue"
              className="loader-logo"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <div className="loader-logo-fallback">
              <span className="lf-yva">YVA</span>
              <span className="lf-vogue">VOGUE</span>
            </div>
          </div>

          {/* MENTION */}
          <div className="loader-mention">
            <span className="mention-line" />
            <span className="mention-text">Styliste · Modéliste</span>
            <span className="mention-line" />
          </div>

          {/* BIENVENUE */}
          <p className="loader-welcome">Bienvenue sur Yva Vogue</p>

          {/* BARRE PROGRESSION */}
          <div className="loader-progress">
            <div className="progress-track">
              <div className="progress-fill" />
              <div className="progress-glow" />
            </div>
            <div className="progress-labels">
              <span>✦ Chargement...</span>
              <span className="progress-pct" />
            </div>
          </div>

        </div>

      </div>

      {/* PARTICULES FLOTTANTES */}
      <div className="loader-particles">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`particle p${i + 1}`} />
        ))}
      </div>

    </div>
  )
}