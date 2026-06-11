import { motion } from 'framer-motion'
import { Shield, Clock, Globe, Award } from 'lucide-react'

const pillars = [
  {
    icon: Shield,
    title: 'Confidencialidade Total',
    desc: 'Seus dados e transações são tratados com o mais alto nível de discrição. Assinamos acordos de sigilo em todas as negociações.',
  },
  {
    icon: Clock,
    title: 'Agilidade Executiva',
    desc: 'Processos enxutos e equipe dedicada garantem que nenhuma oportunidade seja perdida por burocracia ou lentidão.',
  },
  {
    icon: Globe,
    title: 'Rede Global',
    desc: 'Parceiros em mais de 30 países para quem busca propriedades internacionais ou atende clientes estrangeiros interessados no Brasil.',
  },
  {
    icon: Award,
    title: 'Excelência Reconhecida',
    desc: '18 anos consecutivos entre as melhores corretoras de alto padrão do Brasil, premiada pela ABECIP e pelo mercado.',
  },
]

export default function WhyUs() {
  return (
    <section
      className="sec"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--surface)',
      }}
    >
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80"
          alt=""
          className="w-full h-full object-cover"
          style={{ opacity: 0.08 }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--surface) 40%, transparent 100%)' }} />
      </div>

      <div className="wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <div className="eyebrow mb-5">Por que Escolher a Alta</div>
            <h2 className="section-heading mb-8" style={{ color: 'var(--warm-white)' }}>
              Uma corretora que<br />
              <span
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                pensa como você
              </span>
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 48 }}>
              Para clientes de alto padrão, a experiência importa tanto quanto o imóvel. Por isso construímos uma empresa onde cada detalhe é pensado para quem exige o melhor.
            </p>

            <blockquote
              style={{
                borderLeft: '2px solid var(--gold)',
                paddingLeft: 28,
                fontFamily: 'Playfair Display, serif',
                fontStyle: 'italic',
                fontSize: '1.15rem',
                color: 'rgba(245,240,232,0.7)',
                lineHeight: 1.7,
              }}
            >
              "Não vendemos imóveis. Apresentamos estilos de vida."
              <cite style={{ display: 'block', fontStyle: 'normal', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginTop: 12, fontFamily: 'Inter, sans-serif' }}>
                — Carlos Magalhães, Fundador
              </cite>
            </blockquote>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  background: 'rgba(8,8,8,0.6)',
                  border: '1px solid var(--border-subtle)',
                  padding: '32px 28px',
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                  }}
                >
                  <p.icon size={18} style={{ color: 'var(--gold)' }} />
                </div>
                <h4
                  className="font-display"
                  style={{ fontSize: '1.05rem', fontWeight: 400, color: 'var(--warm-white)', marginBottom: 10 }}
                >
                  {p.title}
                </h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--warm-gray)', lineHeight: 1.8 }}>
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
