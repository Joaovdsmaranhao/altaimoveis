const IconInstagram = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
)
const IconLinkedin = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)
const IconYoutube = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
  </svg>
)

const col1 = ['Imóveis à Venda', 'Imóveis para Locação', 'Novos Lançamentos', 'Imóveis Internacionais']
const col2 = ['Compra e Venda', 'Investimentos', 'Gestão Patrimonial', 'Assessoria Jurídica']
const col3 = ['Sobre a Empresa', 'Equipe de Consultores', 'Trabalhe Conosco', 'Contato']

export default function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer style={{ background: 'var(--deep)', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="wrap footer-pad" style={{ maxWidth: 1300 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6 cursor-pointer" onClick={() => scrollTo('hero')}>
              <div style={{ width: 2, height: 28, background: 'var(--gold)' }} />
              <div>
                <div className="font-display text-lg tracking-widest" style={{ color: 'var(--warm-white)', lineHeight: 1, letterSpacing: '0.18em' }}>
                  ALTA
                </div>
                <div style={{ fontSize: '0.45rem', letterSpacing: '0.4em', color: 'var(--gold)', textTransform: 'uppercase', marginTop: 2 }}>
                  IMÓVEIS DE LUXO
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--warm-gray)', lineHeight: 1.85, marginBottom: 28, maxWidth: 260 }}>
              Há 18 anos, conectando pessoas excepcionais a propriedades únicas no Brasil e no mundo.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: IconInstagram, href: '#' },
                { Icon: IconLinkedin, href: '#' },
                { Icon: IconYoutube, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  style={{
                    width: 36,
                    height: 36,
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--warm-gray)',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--gold)'
                  }}
                  onMouseLeave={e => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'var(--border-subtle)'
                    ;(e.currentTarget as HTMLElement).style.color = 'var(--warm-gray)'
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24, fontWeight: 400 }}>
              Imóveis
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {col1.map(l => (
                <li key={l}>
                  <span
                    style={{ fontSize: '0.82rem', color: 'var(--warm-gray)', cursor: 'pointer', transition: 'color 0.3s ease' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--warm-white)')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--warm-gray)')}
                  >
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24, fontWeight: 400 }}>
              Serviços
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {col2.map(l => (
                <li key={l}>
                  <span
                    style={{ fontSize: '0.82rem', color: 'var(--warm-gray)', cursor: 'pointer', transition: 'color 0.3s ease' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--warm-white)')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--warm-gray)')}
                  >
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 24, fontWeight: 400 }}>
              Empresa
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {col3.map(l => (
                <li key={l}>
                  <span
                    style={{ fontSize: '0.82rem', color: 'var(--warm-gray)', cursor: 'pointer', transition: 'color 0.3s ease' }}
                    onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--warm-white)')}
                    onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--warm-gray)')}
                  >
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div
        className="wrap footer-bottom-pad"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          maxWidth: 1300,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <span style={{ fontSize: '0.72rem', color: 'rgba(138,130,120,0.5)' }}>
          © {new Date().getFullYear()} Alta Imóveis de Luxo. Todos os direitos reservados.
        </span>
        <div className="flex gap-8">
          {['Política de Privacidade', 'Termos de Uso', 'CRECI/SP 00000-J'].map(l => (
            <span key={l} style={{ fontSize: '0.7rem', color: 'rgba(138,130,120,0.45)', cursor: 'pointer' }}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
