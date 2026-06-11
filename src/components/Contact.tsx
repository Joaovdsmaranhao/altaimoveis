import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ nome: '', email: '', tel: '', tipo: '', mensagem: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1400)
  }

  const waMsg = `Olá! Tenho interesse em imóveis de luxo. Meu nome é ${form.nome || 'visitante'}.`
  const waUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(waMsg)}`

  return (
    <section id="contato" className="sec" style={{ background: 'var(--surface)' }}>
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="eyebrow mb-5">Fale Conosco</div>
            <h2 className="section-heading mb-8" style={{ color: 'var(--warm-white)' }}>
              Inicie sua<br />
              <span
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                jornada exclusiva
              </span>
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--warm-gray)', lineHeight: 1.9, marginBottom: 56, maxWidth: 440 }}>
              Nossa equipe responde em até 2 horas. Se preferir, agende uma consulta presencial em nosso escritório com champagne e total privacidade.
            </p>

            <div className="flex flex-col gap-8">
              {[
                { icon: Phone, label: 'Telefone', value: '+55 (11) 9 9999-9999', href: 'tel:+5511999999999' },
                { icon: Mail, label: 'E-mail', value: 'contato@altaimoveis.com.br', href: 'mailto:contato@altaimoveis.com.br' },
                { icon: MapPin, label: 'Escritório', value: 'Av. Paulista, 1000 — Jardins, São Paulo', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 20, textDecoration: 'none', color: 'inherit' }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      border: '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <Icon size={17} style={{ color: 'var(--gold)' }} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--warm-gray)', marginBottom: 4 }}>
                      {label}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--warm-white)' }}>{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div
              style={{ height: 1, background: 'var(--border-subtle)', margin: '48px 0' }}
            />

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: '#25D366',
                color: '#fff',
                padding: '14px 32px',
                fontSize: '0.78rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 500,
                transition: 'all 0.3s ease',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.104.546 4.08 1.503 5.805L0 24l6.334-1.479A11.947 11.947 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.894a9.894 9.894 0 01-5.034-1.377l-.361-.215-3.759.877.896-3.663-.235-.376A9.858 9.858 0 012.106 12C2.106 6.53 6.53 2.106 12 2.106c5.47 0 9.894 4.424 9.894 9.894 0 5.47-4.424 9.894-9.894 9.894z"/>
              </svg>
              Conversar no WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {sent ? (
              <div
                style={{
                  height: '100%',
                  minHeight: 400,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 20,
                  background: 'rgba(8,8,8,0.4)',
                  border: '1px solid var(--border)',
                  padding: 60,
                  textAlign: 'center',
                }}
              >
                <CheckCircle size={52} style={{ color: 'var(--gold)' }} />
                <h3 className="font-display" style={{ fontSize: '2rem', color: 'var(--warm-white)', fontWeight: 400 }}>
                  Mensagem Recebida
                </h3>
                <p style={{ color: 'var(--warm-gray)', fontSize: '0.9rem', lineHeight: 1.8, maxWidth: 340 }}>
                  Nosso consultor entrará em contato em até 2 horas úteis. Obrigado por escolher a Alta Imóveis.
                </p>
                <button className="btn-ghost mt-4" onClick={() => setSent(false)}>
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="form-card"
                style={{
                  background: 'rgba(8,8,8,0.4)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <h3
                  className="font-display"
                  style={{ fontSize: '1.5rem', color: 'var(--warm-white)', fontWeight: 400, marginBottom: 40 }}
                >
                  Solicitar Consultoria
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: 4 }}>
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.nome}
                      onChange={set('nome')}
                      placeholder="Seu nome"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: 4 }}>
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.tel}
                      onChange={set('tel')}
                      placeholder="+55 (11) 9 0000-0000"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: 4 }}>
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="seu@email.com"
                    className="input-field"
                  />
                </div>

                <div className="mb-8">
                  <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: 4 }}>
                    Interesse
                  </label>
                  <select value={form.tipo} onChange={set('tipo')} className="input-field">
                    <option value="">Selecione uma opção</option>
                    <option value="compra">Compra de Imóvel</option>
                    <option value="venda">Venda de Imóvel</option>
                    <option value="investimento">Investimento Imobiliário</option>
                    <option value="locacao">Locação Premium</option>
                  </select>
                </div>

                <div className="mb-10">
                  <label style={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--warm-gray)', display: 'block', marginBottom: 4 }}>
                    Mensagem
                  </label>
                  <textarea
                    value={form.mensagem}
                    onChange={set('mensagem')}
                    placeholder="Conte-nos sobre o que está buscando..."
                    rows={4}
                    className="input-field"
                    style={{ resize: 'none' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full justify-center"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? 'Enviando...' : (
                    <>
                      Solicitar Consultoria
                      <Send size={14} />
                    </>
                  )}
                </button>

                <p style={{ fontSize: '0.7rem', color: 'rgba(138,130,120,0.6)', textAlign: 'center', marginTop: 20, lineHeight: 1.6 }}>
                  Seus dados são tratados com total confidencialidade.<br />
                  Nunca compartilhamos informações com terceiros.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
