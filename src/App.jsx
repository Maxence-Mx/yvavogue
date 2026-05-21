// ============================================
// FICHIER : src/App.jsx
// ROLE : Loader bloque TOUT le rendu du site.
// Le site n'est monté qu'APRÈS la fin du loader.
// ============================================

import { useState } from 'react'
import './App.css'
import Loader   from './components/Loader/Loader'
import Navbar   from './components/Navbar/Navbar'
import Hero     from './components/Hero/Hero'
import About    from './components/About/About'
import Vision   from './components/Vision/Vision'
import Domains  from './components/Domains/Domains'
import Gallery  from './components/Gallery/Gallery'
import Services from './components/Services/Services'
import Location from './components/Location/Location'
import Contact  from './components/Contact/Contact'

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false)

  return (
    <div className="app">
      {/* LOADER — toujours rendu en premier, bloque le reste */}
      {!loaderDone && <Loader onDone={() => setLoaderDone(true)} />}

      {/* SITE — monté uniquement après la fin du loader */}
      {loaderDone && (
        <div className="app-content">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Vision />
            <Domains />
            <Gallery />
            <Services />
            <Location />
            <Contact />
          </main>
        </div>
      )}
    </div>
  )
}