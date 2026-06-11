import { motion } from 'framer-motion'
import { Home, TrendingUp, Key, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Compra & Venda',
    desc: 'Assessoria completa na aquisição ou alienação de imóveis de alto padrão, com avaliação justa e processos ágeis. Cada transação é tratada com o máximo de cuidado e expertise.',
    items: ['Avaliação de mercado', 'Negociação estratégica', 'Due diligence completo', 'Assessoria jurídica'],
  },
  {
    icon: TrendingUp,
    title: 'Investimento Imobiliário',
    desc: 'Identificamos oportunidades únicas de valorização no mercado de luxo. Nossa análise proprietária garante decisões baseadas em dados, não em suposições.',
    items: ['Análise de rentabilidade', 'Portfólio diversificado', 'Imóveis na planta', 'Gestão patrimonial'],
  },
  {
    icon: Key,
    title: 'Locação Premium',
    desc: 'Geração de renda com imóveis de alto padrão, sejam temporadas exclusivas ou contratos anuais. Cuidamos de tudo para que você apenas receba os resultados.',
    items: ['Locação de temporada', 'Contratos residenciais', 'Gestão completa', 'Locatários qualificados'],
  },
]

export default function Services() {
  return (
    <section id="servicos" className="sec" style={{ background: 'var(--obsidian)' }}>
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="eyebrow mb-4">O que Fazemos</div>
            <h2 className="section-heading" style={{ color: 'var(--warm-white)' }}>
              Serviços{' '}
              <span
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                especializados
              </span>
            </h2>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--warm-gray)', lineHeight: 1.8, maxWidth: 360 }}>
            Soluções completas para quem exige o melhor no mercado imobiliário de alto padrão.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                transition: 'border-color 0.4s ease',
              }}
              whileHover={{ borderColor: 'rgba(201,168,76,0.35)' } as any}
            >
              <div style={{ padding: '48px 36px 36px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div
                  className="font-display"
                  style={{
                    alignSelf: 'flex-end',
                    fontSize: '3.5rem',
                    color: 'rgba(201,168,76,0.07)',
                    lineHeight: 1,
                    fontWeight: 700,
                    userSelect: 'none',
                    marginBottom: -20,
                    marginTop: -28,
                  }}
                >
                  0{i + 1}
                </div>

                <div
                  style={{
                    width: 52,
                    height: 52,
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 28,
                    flexShrink: 0,
                  }}
                >
                  <s.icon size={22} style={{ color: 'var(--gold)' }} />
                </div>

                <h3
                  className="font-display"
                  style={{ fontSize: '1.35rem', fontWeight: 400, color: 'var(--warm-white)', marginBottom: 14, lineHeight: 1.2 }}
                >
                  {s.title}
                </h3>

                <div style={{ width: 32, height: 1, background: 'var(--gold)', marginBottom: 18 }} />

                <p style={{ fontSize: '0.84rem', color: 'var(--warm-gray)', lineHeight: 1.85, marginBottom: 28 }}>
                  {s.desc}
                </p>

                <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  {s.items.map(item => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.8rem', color: 'rgba(245,240,232,0.5)' }}>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--gold)', flexShrink: 0, opacity: 0.7 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  padding: '18px 36px',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
                onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span style={{ fontSize: '0.68rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                  Saiba mais
                </span>
                <ArrowRight size={14} style={{ color: 'var(--gold)' }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
