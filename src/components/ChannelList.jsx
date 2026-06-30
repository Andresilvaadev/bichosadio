import { useState } from 'react'
import Icon from './Icon.jsx'
import { links, clinic } from '../data/clinic.js'

const tagMap = {
  localizacao: 'Ver no mapa',
  whatsapp:    'Falar agora',
  tour:        'Ver em 360°',
  recepcao:    'Agendar',
  vendas:      'Ver produtos',
  plantao:     '24h',
  avaliar:     'Avaliar',
}

function Row({ icon, label, tag, href, onClick, ok }) {
  const inner = (
    <>
      <span className="row__icon"><Icon name={icon} size={20} /></span>
      <div className="row__text">
        <span className="row__label">{label}</span>
        {tag && <span className="row__tag">{tag}</span>}
      </div>
      <span className="row__arrow" aria-hidden="true">→</span>
    </>
  )
  return href ? (
    <a className="row" href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <button className={`row${ok ? ' row--ok' : ''}`} onClick={onClick}>{inner}</button>
  )
}

export default function ChannelList() {
  const [copied, setCopied] = useState(false)

  const copyPix = async () => {
    try { await navigator.clipboard.writeText(clinic.pixKey) } catch {}
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section className="section channels" id="canais">
      {/* Foto do gato como fundo decorativo */}
      <div className="channels__bg" aria-hidden="true">
        <img src="/images/cat.jpg" alt="" loading="lazy" />
      </div>
      <div className="channels__overlay" aria-hidden="true" />

      <div className="channels__inner">
        <div className="section__head section__head--light">
          <p className="section__eyebrow">Fale com a gente</p>
          <h2 className="section__title">Canais de atendimento</h2>
          <p className="section__sub">Escolha como prefere entrar em contato.</p>
        </div>

        <div className="rows">
          {links.map((l) => (
            <Row key={l.id} icon={l.icon} label={l.label} tag={tagMap[l.id]} href={l.href} />
          ))}
          <Row
            icon="pix"
            label={copied ? 'Chave PIX copiada!' : 'Chave PIX · CNPJ'}
            tag={copied ? '✓' : 'Toque para copiar'}
            onClick={copyPix}
            ok={copied}
          />
        </div>
      </div>
    </section>
  )
}
