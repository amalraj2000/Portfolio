import Reveal from './Reveal'
import { profile } from '../data'
import './About.css'

const facts = [
  { k: 'Based in', v: profile.location },
  { k: 'Focus', v: 'Web apps & interfaces' },
  { k: 'Stack', v: 'Next.js · Laravel · Supabase' },
  { k: 'Open to', v: 'Full-time & freelance' },
]

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="about__grid">
        <div className="about__left">
          <Reveal><span className="eyebrow">About me</span></Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title">
              Turning ideas into <span className="gradient-text">interactive, reliable</span> products.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="about__text">
              I'm a full-stack developer who enjoys the whole picture — designing clean database
              schemas, writing maintainable Laravel back-ends, and bringing it all to life with
              snappy Next.js front-ends and purposeful motion.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="about__text">
              My work spans enterprise compliance portals, EdTech platforms and creative tools.
              Whatever the domain, I aim for code that's easy to reason about and interfaces that
              feel effortless to use.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="about__right">
          <ul className="about__facts">
            {facts.map((f) => (
              <li key={f.k}>
                <span className="about__fact-k">{f.k}</span>
                <span className="about__fact-v">{f.v}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
