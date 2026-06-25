import { useRef } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import Reveal from './Reveal'
import { projects } from '../data'
import './Projects.css'

function TiltCard({ p, index }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const rx = (py - 0.5) * -10
    const ry = (px - 0.5) * 12
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }
  const reset = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'
  }

  return (
    <Reveal delay={(index % 2) * 0.08} className="project-wrap">
      <article
        ref={ref}
        className="project card"
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ '--accent': p.accent }}
      >
        <div className="project__glow" />
        <div className="project__num">{String(index + 1).padStart(2, '0')}</div>
        <div className="project__body">
          <span className="project__tag">{p.tag}</span>
          <h3 className="project__title">{p.title}</h3>
          <p className="project__desc">{p.desc}</p>
          <div className="project__tech">
            {p.tech.map((t) => (
              <span key={t} className="project__chip">{t}</span>
            ))}
          </div>
        </div>
        <span className="project__arrow"><FiArrowUpRight /></span>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section className="section projects" id="work">
      <div className="projects__head">
        <Reveal><span className="eyebrow">Selected work</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">Projects I've built</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-sub">
            A selection of applications across enterprise, EdTech, AI and entertainment.
          </p>
        </Reveal>
      </div>

      <div className="projects__grid">
        {projects.map((p, i) => (
          <TiltCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </section>
  )
}
