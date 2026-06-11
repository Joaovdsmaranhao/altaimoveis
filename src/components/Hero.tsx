import { motion } from 'framer-motion'
import { ChevronDown, MapPin } from 'lucide-react'
import { useState } from 'react'

const ease = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

interface HeroProps {
  onSearch: (q: string) => void
}

export default function Hero({ onSearch }: HeroProps) {
  const [q, setQ] = useState('')

  const handleSearch = () => {
    onSearch(q.trim())
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <section id="hero" className="relative min-h-screen flex flex-col" style={{ background: 'var(--obsidian)' }}>
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85"
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.35 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.2) 40%, rgba(8,8,8,0.7) 80%, rgba(8,8,8,1) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(8,8,8,0.7) 0%, transparent 60%)' }}
        />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px',
          opacity: 0.025,
        }}
      />

      <div className="relative z-10 flex-1 flex flex-col justify-center hero-content">
        <div style={{ maxWidth: 800 }}>
          <motion.div className="eyebrow mb-6" {...fade(0.2)}>
            Imóveis de Luxo — São Paulo & Brasil
          </motion.div>

          <motion.h1 className="hero-headline mb-8" {...fade(0.4)}>
            Onde o{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Luxo
            </span>
            <br />
            encontra o{' '}
            <span style={{ color: 'var(--warm-white)' }}>Lar.</span>
          </motion.h1>

          <motion.p
            {...fade(0.6)}
            style={{
              fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
              color: 'rgba(245,240,232,0.6)',
              maxWidth: 520,
              lineHeight: 1.8,
              marginBottom: 48,
              fontWeight: 300,
            }}
          >
            Selecionamos os imóveis mais exclusivos do Brasil para oferecer uma experiência de compra única — discreta, personalizada e com resultado garantido.
          </motion.p>

          <motion.div
            {...fade(0.75)}
            style={{
              display: 'flex',
              background: 'rgba(22,22,22,0.88)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(201,168,76,0.22)',
              maxWidth: 640,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0 18px',
                borderRight: '1px solid rgba(201,168,76,0.15)',
                flexShrink: 0,
              }}
            >
              <MapPin size={16} style={{ color: 'var(--gold)' }} />
            </div>
            <input
              type="text"
              placeholder="Cidade, bairro ou tipo de imóvel..."
              value={q}
              onChange={e => setQ(e.target.value)}
              onKeyDown={handleKey}
              style={{
                flex: 1,
                minWidth: 0,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--warm-white)',
                padding: '18px 16px',
                fontSize: '0.84rem',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
              }}
            />
            <button
              className="btn-primary"
              style={{ margin: 5, whiteSpace: 'nowrap', flexShrink: 0 }}
              onClick={handleSearch}
            >
              Buscar
            </button>
          </motion.div>

          <motion.div
            {...fade(0.9)}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px 24px',
              marginTop: 28,
              fontSize: '0.68rem',
              color: 'rgba(138,130,120,0.75)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <span>+ de 300 imóveis exclusivos</span>
            <span style={{ color: 'rgba(201,168,76,0.35)' }}>—</span>
            <span>Avaliação personalizada</span>
            <span style={{ color: 'rgba(201,168,76,0.35)' }}>—</span>
            <span>Discrição garantida</span>
          </motion.div>
        </div>
      </div>

      <motion.button
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'rgba(201,168,76,0.6)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Explorar</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>

      <div
        style={{
          position: 'absolute',
          right: 64,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
        className="hidden lg:flex"
      >
        <div style={{ width: 1, height: 80, background: 'linear-gradient(to bottom, transparent, var(--gold))' }} />
        <div style={{ writingMode: 'vertical-rl', fontSize: '0.58rem', letterSpacing: '0.3em', color: 'var(--gold)', textTransform: 'uppercase', opacity: 0.6 }}>
          Scroll Down
        </div>
        <div style={{ width: 1, height: 80, background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
      </div>
    </section>
  )
}
