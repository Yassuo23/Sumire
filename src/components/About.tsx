import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, revealOnce, stagger } from '../lib/motion'

const pillars = [
  {
    kanji: '旬',
    title: 'Ingredientes da estação',
    text: 'Selecionamos o que a estação oferece de melhor. O cardápio acompanha o tempo, não o contrário.',
  },
  {
    kanji: '技',
    title: 'Técnica apurada',
    text: 'Do corte preciso ao fogo do carvão, cada gesto é repetido até se tornar silencioso.',
  },
  {
    kanji: '心',
    title: 'Hospitalidade sincera',
    text: 'Receber bem é um ofício. Cuidamos dos detalhes para que a refeição seja um encontro.',
  },
]

export function About() {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: revealOnce }

  return (
    <section id="sobre" className="section about" aria-labelledby="about-title">
      <div className="container">
        <motion.div className="about__content" variants={stagger} {...motionProps}>
          <motion.span className="eyebrow" variants={fadeUp}>
            A nossa filosofia
          </motion.span>

          <motion.p className="about__pretitle jp" variants={fadeUp}>
            思い
          </motion.p>

          <motion.h2 id="about-title" className="display about__title" variants={fadeUp}>
            Onde a delicadeza
            <br />
            encontra o <em>fogo.</em>
          </motion.h2>

          <motion.div className="about__rule" variants={fadeUp} aria-hidden="true">
            <span />
          </motion.div>

          <motion.p className="about__text" variants={fadeUp}>
            No Sumire, cada prato começa antes da cozinha: na escolha do peixe,
            no tempo do caldo e no cuidado com quem senta à mesa. Buscamos o
            equilíbrio silencioso do <span className="jp">和</span> — onde nada
            sobra e nada falta.
          </motion.p>

          <motion.p className="about__text about__text--muted" variants={fadeUp}>
            É uma cozinha que respeita a estação, a origem e o gesto.
            Simples de servir, demorada de preparar.
          </motion.p>

          <motion.ul className="about__pillars" variants={stagger}>
            {pillars.map((pillar) => (
              <motion.li key={pillar.title} className="pillar" variants={fadeUp}>
                <span className="pillar__kanji jp" aria-hidden="true">{pillar.kanji}</span>
                <span className="pillar__body">
                  <strong className="pillar__title">{pillar.title}</strong>
                  <span className="pillar__text">{pillar.text}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
