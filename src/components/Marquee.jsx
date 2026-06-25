import { ticker } from '../data'
import './Marquee.css'

export default function Marquee() {
  const items = [...ticker, ...ticker]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span className="marquee__item" key={i}>
            {t}
            <span className="marquee__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
