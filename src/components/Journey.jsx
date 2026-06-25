import Reveal from './Reveal'
import { experience, education } from '../data'
import './Journey.css'

export default function Journey() {
  return (
    <section className="section journey" id="journey">
      <div className="journey__head">
        <Reveal><span className="eyebrow">The path</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title">Experience &amp; education</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-sub">My professional journey and academic background.</p>
        </Reveal>
      </div>

      <div className="journey__cols">
        <div className="journey__col">
          <h3 className="journey__col-title">Experience</h3>
          <div className="timeline">
            {experience.map((e, i) => (
              <Reveal key={e.role + i} delay={i * 0.06} className="tl-item">
                <span className="tl-dot" />
                <div className="tl-card card">
                  <div className="tl-top">
                    <h4>{e.role}</h4>
                    <span className="tl-period">{e.period}</span>
                  </div>
                  <p className="tl-company">{e.company}</p>
                  <p className="tl-desc">{e.desc}</p>
                  <div className="tl-tags">
                    {e.tags.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="journey__col">
          <h3 className="journey__col-title">Education</h3>
          <div className="timeline">
            {education.map((e, i) => (
              <Reveal key={e.title + i} delay={i * 0.06} className="tl-item">
                <span className="tl-dot tl-dot--alt" />
                <div className="tl-card card">
                  <div className="tl-top">
                    <h4>{e.title}</h4>
                    <span className="tl-period">{e.period}</span>
                  </div>
                  <p className="tl-desc">{e.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
