import { motion } from 'framer-motion'

const variants = {
  hidden: { y: 36, opacity: 0 },
  show: { y: 0, opacity: 1 },
}

// Fade + rise in when scrolled into view.
export default function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </MotionTag>
  )
}
