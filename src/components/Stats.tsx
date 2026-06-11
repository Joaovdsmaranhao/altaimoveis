import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { num: 18, suffix: '+', label: 'Anos de Experiência' },
  { num: 1200, suffix: '+', label: 'Imóveis Comercializados' },
  { num: 3.8, suffix: 'B', label: 'Em Volume de Vendas (R$)', decimal: true },
  { num: 98, suffix: '%', label: 'Taxa de Satisfação' },
]

function Counter({ target, suffix, decimal }: { target: number; suffix: string; decimal?: boolean }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const dur = 2000
    const start = Date.now()
    const step = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / dur, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setVal(target * ease)
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])

  const display = decimal ? val.toFixed(1) : Math.round(val).toLocaleString('pt-BR')

  return (
    <span ref={ref} className="stat-num">
      {display}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="wrap stats-pad" style={{ maxWidth: 1200 }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="flex flex-col gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Counter target={s.num} suffix={s.suffix} decimal={s.decimal} />
              <div className="gold-divider" />
              <div style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--warm-gray)', textTransform: 'uppercase' }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
