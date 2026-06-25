import { FiGithub, FiLinkedin, FiArrowUpRight } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'
import Reveal from './Reveal'
import Magnetic from './Magnetic'
import { profile } from '../data'
import './Contact.css'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="contact__panel">
        <Reveal><span className="eyebrow">Get in touch</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="contact__title">
            Have a project in mind?<br />
            <span className="gradient-text">Let's build it together.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="contact__sub">
            Whether you want to collaborate, hire, or just say hi — my inbox is always open.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <Magnetic strength={0.3}>
            <a href={`mailto:${profile.email}`} className="contact__mail">
              {profile.email} <FiArrowUpRight />
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.2} className="contact__links">
          <a href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
          <a href={`mailto:${profile.email}`}><HiOutlineMail /> Email</a>
        </Reveal>
      </div>
    </section>
  )
}
