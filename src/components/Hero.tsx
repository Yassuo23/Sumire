import { motion, useReducedMotion } from 'framer-motion'
import { revealOnce } from '../lib/motion'
import banner from '../assets/banner-ameixeira.png'

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="inicio" className="hero" aria-label="Sumire">
      <motion.div
        className="hero__banner"
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={revealOnce}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={banner}
          alt="Pintura tradicional japonesa de flores de ameixeira em galhos, com caligrafia"
          className="hero__banner-img"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__banner-overlay" aria-hidden="true" />
      </motion.div>
    </section>
  )
}
