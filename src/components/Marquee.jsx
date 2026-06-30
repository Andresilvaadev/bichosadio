import { marquee } from '../data/clinic.js'

// Letreiro infinito (ticker) no estilo streetwear.
export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span className="marquee__item" key={i}>
            {t} <span className="marquee__star">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
