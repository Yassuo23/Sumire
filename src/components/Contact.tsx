import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Clock3, MapPin } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { instagramUrl } from '../data/menu'
import { fadeUp, revealOnce, stagger } from '../lib/motion'

const mapsUrl = 'https://maps.app.goo.gl/FyWpXfHVjikfdsxx6'

export function Contact() {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: revealOnce }

  return (
    <section id="contato" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <motion.div className="contact__panel" variants={stagger} {...motionProps}>
          <div className="contact__frame">
            <span className="contact__corner contact__corner--tl" aria-hidden="true" />
            <span className="contact__corner contact__corner--tr" aria-hidden="true" />
            <span className="contact__corner contact__corner--bl" aria-hidden="true" />
            <span className="contact__corner contact__corner--br" aria-hidden="true" />

            <motion.span className="eyebrow" variants={fadeUp}>
              Venha nos visitar
            </motion.span>

            <motion.p className="contact__jp jp" variants={fadeUp}>
              ご案内
            </motion.p>

            <motion.h2 id="contact-title" className="display contact__title" variants={fadeUp}>
              Sua mesa espera
              <br />
              por você.
            </motion.h2>

            <motion.p className="contact__text" variants={fadeUp}>
              Para horários, reservas e novidades, acompanhe o Sumire pelo nosso
              Instagram oficial. Para chegar até nós, use o botão de localização abaixo.
            </motion.p>

            <motion.div className="contact__actions" variants={fadeUp}>
              <a
                className="btn-traditional"
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir o Instagram oficial do Restaurante Sumire em uma nova aba"
              >
                <InstagramIcon size={16} strokeWidth={1.4} />
                <span>@restaurantesumire</span>
                <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
              </a>

              <a
                className="btn-traditional btn-traditional--ghost"
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir a localização do Restaurante Sumire no Google Maps em uma nova aba"
              >
                <MapPin size={16} strokeWidth={1.4} aria-hidden="true" />
                <span>Como chegar</span>
                <ArrowUpRight size={14} strokeWidth={1.4} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.ul className="contact__info" variants={fadeUp}>
              <li>
                <MapPin size={14} strokeWidth={1.4} aria-hidden="true" />
                <span>Localização no Google Maps</span>
              </li>
              <li>
                <Clock3 size={14} strokeWidth={1.4} aria-hidden="true" />
                <span>Horários e reservas pelo perfil oficial</span>
              </li>
            </motion.ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
