import Icon from './Icon.jsx'
import { socials, clinic, valtryx } from '../data/clinic.js'

export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="footer__top">
        <div className="footer__brand">
          <img src="/images/logo.png" alt="Bicho Sadio" className="footer__logo-img" />
        </div>
        <p className="footer__tagline">{clinic.tagline}</p>
      </div>

      <div className="footer__socials">
        {socials.map((s) => (
          <a
            key={s.id}
            className={`social social--${s.variant}`}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
          >
            <Icon name={s.icon} size={20} />
          </a>
        ))}
      </div>

      <address className="footer__addr">
        <Icon name="pin" size={15} />
        {clinic.address.street} · {clinic.address.district} · {clinic.address.city}
      </address>

      <div className="footer__contacts">
        <a href={`tel:${clinic.phone}`}>
          <Icon name="phone" size={13} /> Ligar
        </a>
        <span>·</span>
        <a href={`mailto:${clinic.email}`}>
          <Icon name="mail" size={13} /> {clinic.email}
        </a>
      </div>

    <p className="footer__credit">
  © {new Date().getFullYear()} {clinic.name}. Desenvolvido pela{" "}
  <a
    href="https://valtryxsystems.com.br/"
    target="_blank"
    rel="noopener noreferrer"
  >
    {valtryx.name}
  </a>
  , com carinho para os pets de Altamira.
</p>
    </footer>
  )
}
