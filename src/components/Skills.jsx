import Reveal from './Reveal'
import { skills } from '../data'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="skills__head">
        <Reveal><span className="eyebrow">Toolbox</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">Skills I build with</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-sub">
            A blend of back-end depth and front-end polish — the tools I reach for every day.
          </p>
        </Reveal>
      </div>

      <div className="skills__grid">
        {skills.map((cat, i) => (
          <Reveal key={cat.group} delay={i * 0.08} className="skill-cat card">
            <span className="skill-cat__index">0{i + 1}</span>
            <h3 className="skill-cat__title">{cat.group}</h3>
            <ul className="skill-cat__list">
              {cat.items.map((s) => (
                <li className="skill-chip" key={s} data-cursor="hover">{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
