import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Alexandre Rocha',
    role: 'Empresário — São Paulo',
    text: 'A Alta Imóveis superou todas as minhas expectativas. Encontraram exatamente o que eu buscava em menos de três semanas, com toda a discrição que o processo exigia.',
    avatar: 'AR',
    stars: 5,
  },
  {
    name: 'Mariana Fontes',
    role: 'Executiva de Multinacional — Rio de Janeiro',
    text: 'Processo impecável do início ao fim. O consultor entendeu meu estilo de vida e apresentou apenas imóveis realmente alinhados ao que eu precisava. Comprei no terceiro.',
    avatar: 'MF',
    stars: 5,
  },
  {
    name: 'Roberto & Ana Lima',
    role: 'Família — Balneário Camboriú',
    text: 'Já trabalhei com outras corretoras premium e nunca tive um serviço tão personalizado. A equipe da Alta cuida de cada detalhe como se o imóvel fosse deles. Impressionante.',
    avatar: 'RL',
    stars: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="sec" style={{ background: 'var(--obsidian)' }}>
      <div className="wrap">
        <div className="text-center mb-20">
          <div className="eyebrow mb-4 justify-center" style={{ justifyContent: 'center', display: 'flex' }}>
            Depoimentos
          </div>
          <h2 className="section-heading" style={{ color: 'var(--warm-white)' }}>
            O que nossos{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              clientes
            </span>{' '}
            dizem
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="testimonial"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={13} style={{ color: 'var(--gold)', fill: 'var(--gold)' }} />
                ))}
              </div>

              <p style={{ fontSize: '0.88rem', color: 'rgba(245,240,232,0.7)', lineHeight: 1.9, marginBottom: 36, position: 'relative', zIndex: 1 }}>
                {t.text}
              </p>

              <div style={{ height: 1, background: 'var(--border-subtle)', marginBottom: 24 }} />

              <div className="flex items-center gap-4">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: 'var(--obsidian)',
                    letterSpacing: '0.05em',
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--warm-white)', fontWeight: 400 }}>{t.name}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--warm-gray)', marginTop: 2 }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-12 mt-20"
          style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 48 }}
        >
          {['CRECI/SP', 'ABECIP', 'SECOVI-SP', 'Forbes Real Estate', 'LuxuryEstate.com'].map(b => (
            <span
              key={b}
              style={{
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(138,130,120,0.5)',
                fontWeight: 400,
              }}
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
