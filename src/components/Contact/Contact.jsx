// ============================================
// FICHIER : src/components/Contact/Contact.jsx
// ============================================

import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { Mail, MessageCircle, Send, ArrowUpRight, Loader } from 'lucide-react'
import './Contact.css'

// ── REMPLACE CES 3 VALEURS PAR LES TIENNES ──
const EMAILJS_SERVICE_ID  = 'yvaportfolio'
const EMAILJS_TEMPLATE_ID = 'template_xv8tbys'
const EMAILJS_PUBLIC_KEY  = 'sL7qMGKu9ZW3FBgEF'
// ─────────────────────────────────────────────

function InstagramIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef    = useRef(null)

  const [formData, setFormData] = useState({ name:'', email:'', project:'', message:'' })
  const [focused,  setFocused]  = useState('')
  const [status,   setStatus]   = useState('idle')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in-view') }) },
      { threshold: 0.15 }
    )
    sectionRef.current?.querySelectorAll('.reveal-c').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
      setStatus('success')
      setFormData({ name:'', email:'', project:'', message:'' })
      setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const whatsappMsg = encodeURIComponent("Bonjour Yva Vogue,\n\nJe vous contacte suite à la visite de votre portfolio et je souhaiterais obtenir des informations sur vos créations et services.")

  const links = [
    { icon: MessageCircle, label:'WhatsApp',  value:'+228 70 06 10 09', href:`https://wa.me/+22870061009?text=${whatsappMsg}` },
    { icon: Mail,          label:'Email',     value:'sonouamividavy@gmail.com', href:'mailto:sonouamividavy@gmail.com' },
    { icon: InstagramIcon, label:'Instagram', value:'@yva_vogue', href:'https://www.instagram.com/yva_vogue?igsh=MXRoenJnc3NtN3hrNQ%3D%3D&utm_source=qr' },
  ]

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-header reveal-c">
          <p className="section-label"><span className="or-line"/>✦ Contact</p>
          <h2 className="section-title">Donnons vie<br/><em>à votre vision.</em></h2>
          <div className="divider-or"/>
        </div>

        <div className="contact-inner">
          {/* INFOS */}
          <div className="contact-info reveal-c">
            <p className="contact-intro">Chaque création commence par une conversation. Partagez votre projet, vos envies — et construisons ensemble quelque chose d'unique.</p>
            <div className="contact-links">
              {links.map(({ icon:Icon, label, value, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact-link">
                  <div className="link-icon"><Icon size={20}/></div>
                  <div className="link-text">
                    <span className="link-label">{label}</span>
                    <span className="link-value">{value}</span>
                  </div>
                  <ArrowUpRight size={15} className="link-arrow"/>
                </a>
              ))}
            </div>
          </div>

          {/* FORMULAIRE */}
          <div className="contact-form-wrap reveal-c">
            {status === 'success' ? (
              <div className="form-success">
                <div className="success-ring"><span className="success-check">✦</span></div>
                <p className="success-title">Cool! message envoyé.</p>
                <span className="success-sub">Yva Vogue vous répondra très bientôt à<br/><strong>sonouamividavy@gmail.com</strong></span>
              </div>
            ) : status === 'error' ? (
              <div className="form-error">
                <span className="error-icon">✕</span>
                <p>Oup! Une erreur s'est produite.</p>
                <span>Veuillez réessayer ou contacter via WhatsApp.</span>
              </div>
            ) : (
              <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className={`form-group ${focused==='name'?'focused':''} ${formData.name?'filled':''}`}>
                  <input
                     id="name"
                     name="from_name"
                     type="text"
                     value={formData.name}
                     onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                     onFocus={() => setFocused('name')}
                     onBlur={() => setFocused('')}
                     required
                     autoComplete="off"
                     spellCheck="false"
                   />
                    <label htmlFor="name">Nom complet</label>
                    <div className="field-line"/>
                  </div>
                  <div className={`form-group ${focused==='email'?'focused':''} ${formData.email?'filled':''}`}>
                  <input
                    id="email"
                    name="from_email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    required
                    autoComplete="off"
                    spellCheck="false"
                  />
                    <label htmlFor="email">Adresse email</label>
                    <div className="field-line"/>
                  </div>
                </div>

                <div className={`form-group select-group ${focused==='project'?'focused':''} ${formData.project?'filled':''}`}>
                  <select id="project" name="project" value={formData.project}
                    onChange={handleChange} onFocus={()=>setFocused('project')} onBlur={()=>setFocused('')} required>
                    <option value="" disabled/>
                    <option value="Haute couture sur mesure">Haute couture sur mesure</option>
                    <option value="Prêt-à-porter">Prêt-à-porter</option>
                    <option value="Couture traditionnelle">Couture traditionnelle</option>
                    <option value="Stylisme événementiel">Stylisme événementiel</option>
                    <option value="Collection personnalisée">Collection personnalisée</option>
                    <option value="Autre projet">Autre projet</option>
                  </select>
                  <label htmlFor="project">Type de projet</label>
                  <div className="field-line"/>
                  <span className="select-arrow">↓</span>
                </div>

                <div className={`form-group ${focused==='message'?'focused':''} ${formData.message?'filled':''}`}>
                  <textarea id="message" name="message" rows="5" value={formData.message}
                    onChange={handleChange} onFocus={()=>setFocused('message')} onBlur={()=>setFocused('')} required/>
                  <label htmlFor="message">Votre message</label>
                  <div className="field-line"/>
                </div>

                <button type="submit" className={`form-submit ${status==='sending'?'sending':''}`} disabled={status==='sending'}>
                  {status==='sending' ? (
                    <><span className="submit-text">Envoi en cours...</span><span className="submit-icon spinning"><Loader size={14} strokeWidth={1.5}/></span></>
                  ) : (
                    <><span className="submit-text">Envoyer le message</span><span className="submit-icon"><Send size={14} strokeWidth={1.5}/></span></>
                  )}
                  <div className="submit-bg"/>
                  <div className="submit-shine"/>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-logo-wrap">
              <img src="/images/logo.png" alt="Yva Vogue" className="footer-logo-img"
                onError={(e)=>{ e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}/>
              <span className="footer-logo-fallback">
                <span className="logo-yva">YVA</span><span className="logo-vogue">VOGUE</span>
              </span>
            </div>
            <p className="footer-slogan">L'élégance sur mesure, par Yva Vogue.</p>
            <div className="footer-links">
              <a href={`https://wa.me/+22870061009?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <span>·</span>
              <a href="mailto:sonouamividavy@gmail.com">Email</a>
              <span>·</span>
              <a href="https://www.instagram.com/yva_vogue?igsh=MXRoenJnc3NtN3hrNQ%3D%3D" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
            <div className="footer-bottom">
            <a href="https://maxime-portfolio-v2.netlify.app/" target="_blank" rel="noopener noreferrer" className="footer-portfolio" title="Portfolio du développeur">
                <img src="/images/logomx.png" alt="Portfolio Maxime" className="footer-portfolio-img"
                  onError={(e)=>{ e.target.style.display='none'; e.target.nextSibling.style.display='block' }}/>
                <span className="footer-portfolio-fallback">MX</span>
              </a>

              <p className="footer-copy">© {new Date().getFullYear()} Yva Vogue — Lomé, Togo. Tous droits réservés.</p>
              
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}