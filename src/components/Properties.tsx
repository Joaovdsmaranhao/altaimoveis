import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bed, Bath, Maximize2, ArrowUpRight, X } from 'lucide-react'
import { properties } from '../data/properties'
import type { Region } from '../data/properties'

type Filter = 'Todos' | Region
const filters: Filter[] = ['Todos', 'São Paulo', 'Rio de Janeiro', 'Interior', 'Litoral']

interface PropertiesProps {
  searchQuery: string
  onClearSearch: () => void
}

export default function Properties({ searchQuery, onClearSearch }: PropertiesProps) {
  const [active, setActive] = useState<Filter>('Todos')

  useEffect(() => {
    if (searchQuery) setActive('Todos')
  }, [searchQuery])

  const visible = properties.filter(p => {
    const matchesRegion = active === 'Todos' || p.region === active
    if (!matchesRegion) return false
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q)
    )
  })

  const isSearching = searchQuery.length > 0

  return (
    <section id="imoveis" className="sec" style={{ background: 'var(--obsidian)' }}>
      <div className="wrap">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            marginBottom: 56,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
            <div>
              <div className="eyebrow mb-4">Portfólio Exclusivo</div>
              <h2 className="section-heading" style={{ color: 'var(--warm-white)' }}>
                Propriedades<br />
                <span
                  style={{
                    fontStyle: 'italic',
                    background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Selecionadas
                </span>
              </h2>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--warm-gray)', lineHeight: 1.8, maxWidth: 340 }}>
              Cada imóvel em nosso portfólio passa por uma rigorosa curadoria de localização, acabamento e potencial de valorização.
            </p>
          </div>
        </div>

        <AnimatePresence>
          {isSearching && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(201,168,76,0.08)',
                border: '1px solid rgba(201,168,76,0.25)',
                padding: '14px 20px',
                marginBottom: 24,
              }}
            >
              <span style={{ fontSize: '0.8rem', color: 'var(--warm-gray)' }}>
                Resultados para{' '}
                <strong style={{ color: 'var(--gold)', fontWeight: 400 }}>"{searchQuery}"</strong>
                {' '}— {visible.length} imóv{visible.length === 1 ? 'el' : 'eis'} encontrado{visible.length !== 1 ? 's' : ''}
              </span>
              <button
                onClick={onClearSearch}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--warm-gray)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                <X size={13} /> Limpar busca
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {!isSearching && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 40 }}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActive(f)}
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  padding: '10px 24px',
                  border: '1px solid',
                  borderColor: active === f ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                  background: active === f ? 'var(--gold)' : 'transparent',
                  color: active === f ? 'var(--obsidian)' : 'var(--warm-gray)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: active === f ? 500 : 300,
                  whiteSpace: 'nowrap',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 28,
          }}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                className="prop-card"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <div style={{ height: 240, overflow: 'hidden', position: 'relative' }}>
                  <img src={p.img} alt={p.title} className="prop-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="prop-overlay" />
                  <div style={{ position: 'absolute', top: 16, left: 16 }}>
                    <span className="badge">{p.tag}</span>
                  </div>
                  <div style={{ position: 'absolute', bottom: 16, right: 16 }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        background: 'rgba(201,168,76,0.15)',
                        border: '1px solid var(--gold)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <ArrowUpRight size={16} style={{ color: 'var(--gold)' }} />
                    </div>
                  </div>
                </div>

                <div style={{ padding: '22px 22px 18px' }}>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '0.18em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>
                    {p.location}
                  </div>
                  <h3
                    className="font-display"
                    style={{ fontSize: '1.15rem', fontWeight: 400, color: 'var(--warm-white)', marginBottom: 14, lineHeight: 1.25 }}
                  >
                    {p.title}
                  </h3>

                  <div style={{ height: 1, background: 'var(--border-subtle)', marginBottom: 14 }} />

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'var(--warm-gray)', fontSize: '0.75rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Bed size={12} />{p.bedrooms}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Bath size={12} />{p.bathrooms}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Maximize2 size={12} />{p.area}
                      </span>
                    </div>
                    <div
                      className="font-display"
                      style={{ fontSize: '1rem', color: 'var(--gold)', fontWeight: 400, whiteSpace: 'nowrap', flexShrink: 0 }}
                    >
                      {p.price}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', padding: '80px 20px' }}
          >
            <p style={{ color: 'var(--warm-gray)', fontSize: '0.9rem', marginBottom: 16 }}>
              Nenhum imóvel encontrado{isSearching ? ` para "${searchQuery}"` : ' nesta região'}.
            </p>
            <button
              className="btn-ghost"
              onClick={() => { onClearSearch(); setActive('Todos') }}
              style={{ fontSize: '0.72rem' }}
            >
              Ver todos os imóveis
            </button>
          </motion.div>
        )}

        {visible.length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 56 }}>
            <button
              className="btn-ghost"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Solicitar Portfólio Completo
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
