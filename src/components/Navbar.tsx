import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = ['Início', 'Imóveis', 'Sobre', 'Serviços', 'Contato']
const ids = ['hero', 'imoveis', 'sobre', 'servicos', 'contato']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
          <div style={{ width: 2, height: 28, background: 'var(--gold)' }} />
          <div>
            <div className="font-display text-lg tracking-widest" style={{ color: 'var(--warm-white)', lineHeight: 1, letterSpacing: '0.18em' }}>
              ALTA
            </div>
            <div style={{ fontSize: '0.5rem', letterSpacing: '0.4em', color: 'var(--gold)', textTransform: 'uppercase', marginTop: 2 }}>
              IMÓVEIS DE LUXO
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l, i) => (
            <span key={l} className="nav-link" onClick={() => scrollTo(ids[i])}>
              {l}
            </span>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="tel:+5511999999999" style={{ fontSize: '0.72rem', letterSpacing: '0.1em', color: 'var(--gold)' }}>
            +55 (11) 9 9999-9999
          </a>
          <button className="btn-primary" onClick={() => scrollTo('contato')}>
            Falar com Consultor
          </button>
        </div>

        <button
          className="md:hidden"
          style={{ color: 'var(--warm-white)', background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((l, i) => (
              <motion.span
                key={l}
                className="mobile-nav-link"
                onClick={() => scrollTo(ids[i])}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                {l}
              </motion.span>
            ))}
            <motion.div
              className="mt-8 flex flex-col items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <a href="tel:+5511999999999" style={{ color: 'var(--gold)', fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                +55 (11) 9 9999-9999
              </a>
              <button className="btn-primary" onClick={() => scrollTo('contato')}>
                Falar com Consultor
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
