import Icon from './Icon.jsx'
import ContactActions from './ContactActions.jsx'
import { clinic, links } from '../data/clinic.js'

const find = (id) => links.find((l) => l.id === id)

export default function Hero() {
  const plantao  = find('plantao')
  const recepcao = find('recepcao')
  const local    = find('localizacao')

  return (
    <header className="hero" id="topo">
      <div className="hero__bg" aria-hidden="true">
        <img src="/images/hero-dog.jpg" alt="" />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <nav className="topnav">
        <div className="topnav__logo">
          <img src="/images/logo.png" alt="Bicho Sadio" className="topnav__logo-img" />
        </div>
        <span className="topnav__loc">{clinic.address.city}</span>
        <a className="topnav__cta" href={recepcao?.href} target="_blank" rel="noreferrer">
          Agendar consulta
        </a>
      </nav>

      <div className="hero__inner">
        <p className="hero__eyebrow">
          Clínica Veterinária &amp; Pet Shop · Altamira-PA
        </p>

        <h1 className="hero__title">
          Cuidado com amor<br />
          <span className="hero__accent">para o seu pet</span>
        </h1>

        <p className="hero__claim">
          Atendimento veterinário completo e emergencial 24h.
          Porque seu melhor amigo merece o melhor cuidado.
        </p>

        <div className="hero__ctas">
          <a className="btn btn--primary" href={recepcao?.href} target="_blank" rel="noreferrer">
            <Icon name="calendar" size={18} />
            Agendar consulta
          </a>
          <a className="btn btn--danger" href={plantao?.href} target="_blank" rel="noreferrer">
            <Icon name="ambulance" size={18} />
            Emergência 24h
          </a>
          <a className="btn btn--outline" href={local?.href} target="_blank" rel="noreferrer">
            <Icon name="pin" size={18} />
            Como chegar
          </a>
        </div>

        <ContactActions />
      </div>
    </header>
  )
}
