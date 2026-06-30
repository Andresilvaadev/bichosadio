import { useState } from 'react'
import Icon from './Icon.jsx'
import { clinic } from '../data/clinic.js'

// Barra utilitária: Salvar contato (vCard), Ligar, QR Code e Compartilhar.
export default function ContactActions() {
  const [qrOpen, setQrOpen] = useState(false)
  const [toast, setToast] = useState('')

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  const handleShare = async () => {
    const data = {
      title: clinic.name,
      text: `${clinic.name} — ${clinic.tagline}`,
      url: clinic.cardUrl,
    }
    if (navigator.share) {
      try {
        await navigator.share(data)
      } catch {
        /* cancelado */
      }
    } else {
      await navigator.clipboard?.writeText(clinic.cardUrl)
      showToast('Link copiado')
    }
  }

  const handleSaveContact = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${clinic.name}`,
      `ORG:${clinic.name}`,
      `TITLE:${clinic.tagline}`,
      `TEL;TYPE=WORK,VOICE:${clinic.phone}`,
      `EMAIL:${clinic.email}`,
      `ADR;TYPE=WORK:;;${clinic.address.street};${clinic.address.district};${clinic.address.city};;`,
      `URL:${clinic.cardUrl}`,
      'END:VCARD',
    ].join('\n')
    const blob = new Blob([vcard], { type: 'text/vcard' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'bicho-sadio.vcf'
    a.click()
    URL.revokeObjectURL(url)
    showToast('Contato salvo')
  }

  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&margin=12&data=${encodeURIComponent(
    clinic.cardUrl
  )}`

  const items = [
    { icon: 'contact', label: 'Salvar', onClick: handleSaveContact },
    { icon: 'phone', label: 'Ligar', href: `tel:${clinic.phone}` },
    { icon: 'qr', label: 'QR Code', onClick: () => setQrOpen(true) },
    { icon: 'share', label: 'Compartilhar', onClick: handleShare },
  ]

  return (
    <>
      <div className="util-bar">
        {items.map((it) =>
          it.href ? (
            <a key={it.label} className="util-btn" href={it.href}>
              <Icon name={it.icon} size={18} />
              <span>{it.label}</span>
            </a>
          ) : (
            <button key={it.label} className="util-btn" onClick={it.onClick}>
              <Icon name={it.icon} size={18} />
              <span>{it.label}</span>
            </button>
          )
        )}
      </div>

      {qrOpen && (
        <div className="qr-modal" onClick={() => setQrOpen(false)}>
          <div className="qr-modal__box" onClick={(e) => e.stopPropagation()}>
            <button className="qr-modal__close" onClick={() => setQrOpen(false)}>
              ×
            </button>
            <h2 className="qr-modal__title">APONTE A CÂMERA</h2>
            <img className="qr-modal__img" src={qrSrc} alt="QR Code do cartão" />
            <p className="qr-modal__hint">{clinic.name}</p>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  )
}
