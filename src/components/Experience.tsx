import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, revealOnce, stagger } from '../lib/motion'

const moments = [
  {
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=75',
    alt: 'Tigela de ramen japonês fumegante',
    kanji: '温',
    title: 'O caldo',
    caption: 'Dezoito horas de fogo baixo. Um sabor que não se apressa e recompensa quem espera.',
  },
  {
    image: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=900&q=75',
    alt: 'Prato de sashimi fresco',
    kanji: '鮮',
    title: 'O corte',
    caption: 'Peixe do dia, tratado com respeito. O essencial, sem excessos — apenas frescor.',
  },
  {
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=75',
    alt: 'Doce japonês mochi',
    kanji: '甘',
    title: 'O final',
    caption: 'Um doce suave para encerrar com calma. A última nota de uma refeição equilibrada.',
  },
] as const

export function Experience() {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: revealOnce }

  return (
    <section id="experiencia" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <motion.div className="experience__head" variants={stagger} {...motionProps}>
          <motion.span className="eyebrow" variants={fadeUp}>
            A experiência
          </motion.span>
          <motion.p className="experience__jp jp" variants={fadeUp}>
            おもてなし
          </motion.p>
          <motion.h2 id="experience-title" className="display experience__title" variants={fadeUp}>
            Mais que uma refeição,
            <br />
            <em>um encontro.</em>
          </motion.h2>
        </motion.div>

        <motion.ul className="moments" variants={stagger} {...motionProps}>
          {moments.map((moment) => (
            <motion.li key={moment.title} className="moment" variants={fadeUp}>
              <div className="moment__media">
                <img
                  src={moment.image}
                  alt={moment.alt}
                  className="moment__img"
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={675}
                />
              </div>
              <div className="moment__body">
                <span className="moment__kanji jp" aria-hidden="true">{moment.kanji}</span>
                <h3 className="moment__title">{moment.title}</h3>
                <p className="moment__caption">{moment.caption}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div className="quote-band" variants={fadeUp} {...motionProps}>
          <div className="quote-band__inner">
            <span className="quote-band__mark jp" aria-hidden="true">一期一会</span>
            <div className="quote-band__content">
              <p className="quote-band__label">Ichigo ichie</p>
              <p className="quote-band__text">
                "Um encontro, uma só vez." Recebemos cada pessoa à mesa com a atenção
                que um momento único merece.
              </p>
            </div>
            <span className="quote-band__seal jp" aria-hidden="true">
              <span>菫</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
