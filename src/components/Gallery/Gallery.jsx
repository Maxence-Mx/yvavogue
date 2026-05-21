// ============================================
// FICHIER : src/components/Gallery/Gallery.jsx
// ROLE : Galerie avec défilement infini fluide.
// Drag manuel CORRIGÉ : pointer events natifs.
// Clic image = zoom x2 sur cette image seule.
// Les autres sliders continuent indépendamment.
// ============================================

import { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import './Gallery.css'

const BASE = '/images/'
function imgs(prefix, ext='png', count=10) {
  return Array.from({ length:count }, (_,i) => ({ src:`${BASE}${prefix}${i+1}.${ext}`, alt:`${prefix}${i+1}` }))
}

const galleryGroups = [
  { id:'hcf',  label:'Haute Couture',          sub:'Femme',  dir:'left',  images:imgs('hcf') },
  { id:'hch',  label:'Haute Couture',          sub:'Homme',  dir:'right', images:imgs('hch') },
  { id:'ctf',  label:'Couture Traditionnelle', sub:'Femme',  dir:'left',  images:imgs('ctf') },
  { id:'cth',  label:'Couture Traditionnelle', sub:'Homme',  dir:'right', images:imgs('cth') },
  { id:'ctc',  label:'Couture Traditionnelle', sub:'Couple', dir:'left',  images:imgs('ctc') },
  { id:'cmf',  label:'Couture Moderne',        sub:'Femme',  dir:'right', images:imgs('cmf') },
  { id:'cmh',  label:'Couture Moderne',        sub:'Homme',  dir:'left',  images:imgs('cmh') },
  { id:'cmc',  label:'Couture Moderne',        sub:'Couple', dir:'right', images:imgs('cmc') },
  { id:'papf', label:'Prêt-à-Porter',          sub:'Femme',  dir:'left',  images:imgs('papf') },
  { id:'paph', label:'Prêt-à-Porter',          sub:'Homme',  dir:'right', images:imgs('paph') },
  { id:'papc', label:'Prêt-à-Porter',          sub:'Couple', dir:'left',  images:imgs('papc') },
]

// ─── SLIDER INDÉPENDANT ──────────────────────────────────────────────────────
function InfiniteSlider({ group }) {
  const trackRef    = useRef(null)
  const animRef     = useRef(null)
  const posRef      = useRef(0)
  const pausedRef   = useRef(false)
  const [activeIdx, setActiveIdx] = useState(null)

  const ITEM_W = 310
  const SPEED  = 1.5
  const items  = [...group.images, ...group.images, ...group.images]
  const setW   = ITEM_W * group.images.length

  // Animation auto
  useEffect(() => {
    posRef.current = group.dir === 'right' ? -(setW * 1.5) : -setW * 0.5

    const tick = () => {
      if (!pausedRef.current && trackRef.current) {
        if (group.dir === 'left') {
          posRef.current -= SPEED
          // Reset fluide : revient au 2e set pour boucle infinie
          if (posRef.current <= -setW) posRef.current += setW
        } else {
          posRef.current += SPEED
          if (posRef.current >= -setW) posRef.current -= setW
        }
        trackRef.current.style.transform = `translateX(${posRef.current}px)`
      }
      animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [group, setW])

  // Clic image : zoom uniquement, pas de drag
  const handleClick = (realIdx, e) => {
    // Si on a dragué, ignorer le clic
    if (dragState.current.didDrag) return
    if (activeIdx === realIdx) {
      setActiveIdx(null)
      pausedRef.current = false
    } else {
      setActiveIdx(realIdx)
      pausedRef.current = true
    }
  }

  // ── DRAG MANUEL ──
  const dragState = useRef({ active: false, startX: 0, startPos: 0, didDrag: false })
  const viewportRef = useRef(null)

  const onDragStart = useCallback((clientX) => {
    dragState.current = { active: true, startX: clientX, startPos: posRef.current, didDrag: false }
    pausedRef.current = true
    if (trackRef.current) trackRef.current.style.transition = 'none'
  }, [])

  const onDragMove = useCallback((clientX) => {
    if (!dragState.current.active) return
    const dx = clientX - dragState.current.startX
    if (Math.abs(dx) > 4) dragState.current.didDrag = true
    posRef.current = dragState.current.startPos + dx
    if (trackRef.current) trackRef.current.style.transform = `translateX(${posRef.current}px)`
  }, [])

  const onDragEnd = useCallback(() => {
    if (!dragState.current.active) return
    dragState.current.active = false
    // Reprendre auto si pas d'image active
    if (activeIdx === null) pausedRef.current = false
  }, [activeIdx])

  // MOUSE events
  const onMouseDown = (e) => { e.preventDefault(); onDragStart(e.clientX) }
  const onMouseMove = useCallback((e) => { onDragMove(e.clientX) }, [onDragMove])
  const onMouseUp   = useCallback(() => { onDragEnd() }, [onDragEnd])

  // TOUCH events
  const onTouchStart = (e) => { onDragStart(e.touches[0].clientX) }
  const onTouchMove  = (e) => { onDragMove(e.touches[0].clientX) }
  const onTouchEnd   = () => { onDragEnd() }

  // Global mouse up pour éviter le blocage si on relâche hors du slider
  useEffect(() => {
    const up = () => { if(dragState.current.active) onDragEnd() }
    window.addEventListener('mouseup', up)
    window.addEventListener('mousemove', (e) => { if(dragState.current.active) onDragMove(e.clientX) })
    return () => window.removeEventListener('mouseup', up)
  }, [onDragEnd, onDragMove])

  return (
    <div
      className="slider-viewport"
      ref={viewportRef}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      style={{ cursor: dragState.current.active ? 'grabbing' : 'grab' }}
    >
      <div className="slider-track" ref={trackRef}>
        {items.map((img, idx) => {
          const realIdx = idx % group.images.length
          const isActive = activeIdx === realIdx
          return (
            <div
              key={idx}
              className={`slider-item ${isActive ? 'active' : ''}`}
              onClick={(e) => handleClick(realIdx, e)}
            >
              <div className="slider-img-wrap">
                <img src={img.src} alt={img.alt} loading="lazy" className="slider-img" draggable={false}
                  onError={(e) => { e.target.style.display='none'; if(e.target.nextSibling) e.target.nextSibling.style.display='flex' }}/>
                <div className="img-fallback"><span>{img.alt.toUpperCase()}</span></div>
                <div className="slider-overlay"><span className="overlay-icon">{isActive ? '×' : '+'}</span></div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="fade-left"/>
      <div className="fade-right"/>
    </div>
  )
}

// ─── PRINCIPAL ───────────────────────────────────────────────────────────────
export default function Gallery() {
  const INITIAL = 3, STEP = 3
  const [visible, setVisible]     = useState(INITIAL)
  const [animating, setAnimating] = useState(false)

  const showMore = () => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => { setVisible(v => Math.min(v+STEP, galleryGroups.length)); setAnimating(false) }, 200)
  }

  const showLess = () => {
    setVisible(INITIAL)
    setTimeout(() => document.getElementById('gallery')?.scrollIntoView({ behavior:'smooth' }), 100)
  }

  const allVisible = visible >= galleryGroups.length

  return (
    <section className="gallery" id="gallery">
      {/* EN-TÊTE AVEC PHOTO */}
<div className="gallery-hero">
  <img
    src="/images/yvap6.png"
    alt="Yva Vogue Galerie"
    className="gallery-hero-photo"
    onError={(e) => { e.target.style.display='none' }}
  />
  <div className="gallery-hero-overlay"/>
  <div className="gallery-hero-fade"/>
  <div className="gallery-hero-content container">
    <p className="section-label"><span className="or-line"/>✦ Galerie des créations</p>
    <h2 className="section-title">L'œuvre en<br/><em>mouvement.</em></h2>
    <div className="divider-or"/>
  </div>
</div>

      <div className="gallery-rows">
        {galleryGroups.slice(0, visible).map(group => (
          <div className="gallery-row" key={group.id}>
            <div className="row-label container">
              <span className="row-label-main">{group.label}</span>
              <span className="row-label-sub">{group.sub}</span>
            </div>
            <InfiniteSlider group={group}/>
          </div>
        ))}
      </div>

      <div className="gallery-actions container">
        {!allVisible && (
          <button className={`gallery-btn ${animating?'loading':''}`} onClick={showMore} disabled={animating}>
            <span>✦ Voir plus de créations</span><ChevronDown size={16} strokeWidth={1.5}/>
          </button>
        )}
        {visible > INITIAL && (
          <button className="gallery-btn outline" onClick={showLess}>
            <span>Réduire</span><ChevronUp size={16} strokeWidth={1.5}/>
          </button>
        )}
        {!allVisible && <span className="gallery-counter">{visible} / {galleryGroups.length} galeries</span>}
      </div>
    </section>
  )
}