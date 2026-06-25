import { profile } from '../data'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#top" className="footer__logo">
          <span className="gradient-text">{profile.name}</span>
        </a>
        <p className="footer__note">
          Designed &amp; built with React + Framer Motion · {new Date().getFullYear()}
        </p>
        <a href="#top" className="footer__top">Back to top ↑</a>
      </div>
    </footer>
  )
}
