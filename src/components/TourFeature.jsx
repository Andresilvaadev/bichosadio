import Icon from './Icon.jsx'
import { links } from '../data/clinic.js'

export default function TourFeature() {
  const tour = links.find((l) => l.id === 'tour')

  return (
    <section className="tour" id="tour">
      <div className="tour__media" aria-hidden="true">
        <img src="/images/tour.jpg" alt="" loading="lazy" />
      </div>
      <div className="tour__overlay" aria-hidden="true" />

      <div className="tour__content">
        <span className="tour__badge">
          <span className="tour__ring">
            <Icon name="play" size={16} />
          </span>
          Tour Virtual 360°
        </span>

        <h2 className="tour__title">
          Conheça nossa clínica<br />
          <span className="tour__accent">sem sair de casa</span>
        </h2>

        <p className="tour__sub">
          Faça um passeio interativo em 360° pela Bicho Sadio — recepção,
          consultórios e toda a estrutura de atendimento. Venha se sentir
          em casa antes mesmo de chegar.
        </p>

        <a className="tour__cta" href={tour?.href} target="_blank" rel="noopener noreferrer">
          <span className="tour__play-btn" aria-hidden="true">
            <Icon name="play" size={14} />
          </span>
          Iniciar Tour 360°
        </a>
      </div>
    </section>
  )
}
