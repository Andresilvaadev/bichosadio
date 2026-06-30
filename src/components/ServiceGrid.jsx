import Icon from './Icon.jsx'
import { products } from '../data/clinic.js'

export default function ServiceGrid() {
  return (
    <section className="section services" id="servicos">
      <div className="section__head">
        <p className="section__eyebrow">O que oferecemos</p>
        <h2 className="section__title">Serviços &amp; Produtos</h2>
        <p className="section__sub">
          Tudo que o seu pet precisa, com carinho e responsabilidade.
        </p>
      </div>

      <div className="services__grid">
        {products.map((p) => (
          <a
            key={p.id}
            className="card"
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="card__img-wrap">
              <img
                className="card__img"
                src={p.image}
                alt={p.title}
                loading="lazy"
              />
            </div>
            <div className="card__body">
              <h3 className="card__title">{p.title}</h3>
              <p className="card__desc">{p.description}</p>
              <span className="card__cta">
                {p.cta}
                <Icon name="arrow" size={15} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
