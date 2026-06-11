import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Properties from './components/Properties'
import About from './components/About'
import Services from './components/Services'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import CustomCursor from './components/CustomCursor'

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (q: string) => {
    setSearchQuery(q)
    setTimeout(() => {
      document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  return (
    <div style={{ background: 'var(--obsidian)', minHeight: '100vh' }}>
      <CustomCursor />
      <Navbar />
      <Hero onSearch={handleSearch} />
      <Stats />
      <Properties searchQuery={searchQuery} onClearSearch={() => setSearchQuery('')} />
      <About />
      <Services />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
