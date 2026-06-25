import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowDownRight, FiGithub, FiLinkedin } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'
import Magnetic from './Magnetic'
import { profile, stats } from '../data'
import './Hero.css'

function RotatingRole() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % profile.roles.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="hero__role">
      <motion.span
        key={i}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '-100%', opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-text"
      >
        {profile.roles[i]}
      </motion.span>
    </span>
  )
}

function PhotoFrame() {
  const ref = useRef(null)
  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(900px) rotateX(${(py - 0.5) * -8}deg) rotateY(${(px - 0.5) * 8}deg)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'
  }

  return (
    <motion.div
      className="hero__photo-wrap"
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
    >
      <div className="hero__photo-glow" />
      <div className="hero__photo" ref={ref} onMouseMove={handleMove} onMouseLeave={reset}>
        <img
          src="/profile.jpg"
          alt={profile.name}
          onError={(e) => { e.currentTarget.src = '/profile-placeholder.JPG' }}
        />
        <div className="hero__photo-ring" />
      </div>

      <div className="hero__chip hero__chip--1">Next.js</div>
      <div className="hero__chip hero__chip--2">Supabase</div>
      <div className="hero__chip hero__chip--3">Laravel</div>
    </motion.div>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const item = {
  hidden: { y: 28, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <header className="hero section" id="top">
      <div className="hero__layout">
        <motion.div className="hero__content" variants={container} initial="hidden" animate="show">
          <motion.div className="hero__badge" variants={item}>
            <span className="hero__pulse" /> Available for work · {profile.location}
          </motion.div>

          <motion.h1 className="hero__title" variants={item}>
            I’m {profile.name.split(' ')[0]}, a<br />
            <RotatingRole />
          </motion.h1>

          <motion.p className="hero__intro" variants={item}>
            {profile.intro}
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <Magnetic>
              <a href="#work" className="btn btn-primary">
                View my work <FiArrowDownRight />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn-ghost">Get in touch</a>
            </Magnetic>
            <div className="hero__socials">
              <Magnetic strength={0.5}>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
              </Magnetic>
              <Magnetic strength={0.5}>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              </Magnetic>
              <Magnetic strength={0.5}>
                <a href={`mailto:${profile.email}`} aria-label="Email"><HiOutlineMail /></a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.div className="hero__stats" variants={item}>
            {stats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <span className="hero__stat-value gradient-text">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <PhotoFrame />
      </div>

      <a href="#about" className="hero__scroll">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </a>
    </header>
  )
}
