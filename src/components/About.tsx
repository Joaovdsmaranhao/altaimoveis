import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const values = [
  'Curadoria exclusiva de imóveis premium',
  'Atendimento personalizado e discreto',
  'Equipe com formação em mercado de luxo',
  'Rede de parceiros nacionais e internacionais',
]

export default function About() {
  return (
    <section id="sobre" className="sec" style={{ background: 'var(--deep)', overflow: 'hidden' }}>
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div style={{ position: 'relative', height: 580 }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '75%', height: '75%', overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700&q=80"
                  alt="Interior luxuoso"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: '55%',
                  height: '55%',
                  overflow: 'hidden',
                  border: '4px solid var(--obsidian)',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?w=500&q=80"
                  alt="Consultoria premium"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                style={{
                  position: 'absolute',
                  top: '60%',
                  left: '50%',
                  transform: 'translate(-50%,-50%)',
                  background: 'var(--obsidian)',
                  border: '1px solid var(--border)',
                  padding: '24px 32px',
                  textAlign: 'center',
                  zIndex: 10,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div className="stat-num" style={{ fontSize: '2.8rem' }}>18+</div>
                <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--warm-gray)', textTransform: 'uppercase', marginTop: 6 }}>
                  Anos de mercado
                </div>
              </motion.div>
              <div
                style={{
                  position: 'absolute',
                  top: -20,
                  left: -20,
                  width: 100,
                  height: 100,
                  border: '1px solid rgba(201,168,76,0.2)',
                  zIndex: 0,
                }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="eyebrow mb-5">Nossa História</div>
            <h2 className="section-heading mb-8" style={{ color: 'var(--warm-white)' }}>
              Mais de duas décadas<br />
              <span
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                construindo sonhos
              </span>
            </h2>

            <p style={{ fontSize: '0.95rem', color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 24 }}>
              Fundada em 2006, a Alta Imóveis nasceu da convicção de que a aquisição de um imóvel de alto padrão deve ser uma experiência tão refinada quanto o próprio espaço.
            </p>
            <p style={{ fontSize: '0.95rem', color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 40 }}>
              Nossa equipe de consultores especializados combina décadas de experiência com uma abordagem humana e discreta, oferecendo soluções que vão além da compra — criamos conexões entre pessoas e lugares excepcionais.
            </p>

            <div className="flex flex-col gap-4" style={{ marginBottom: 48 }}>
              {values.map((v, i) => (
                <motion.div
                  key={v}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <CheckCircle size={17} style={{ color: 'var(--gold)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.88rem', color: 'rgba(245,240,232,0.75)', letterSpacing: '0.02em' }}>
                    {v}
                  </span>
                </motion.div>
              ))}
            </div>

            <button
              className="btn-primary"
              onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Conheça Nossa Equipe
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
