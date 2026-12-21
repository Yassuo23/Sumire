import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, revealOnce, stagger } from '../lib/motion'

type Photo = {
  src: string
  alt: string
  caption: string
  size: 'tall' | 'wide' | 'small'
}

const photos: Photo[] = [
  {
    src: 'https://images.unsplash.com/photo-1769966128624-7452b90b09dc?auto=format&fit=crop&w=1200&q=75',
    alt: 'Entrada tradicional de restaurante japonês com lanternas de papel e cortina noren',
    caption: 'A entrada',
    size: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1787931597082-50d92f5287dc?auto=format&fit=crop&w=900&q=75',
    alt: 'Pessoas jantando em um restaurante japonês com balcão de madeira',
    caption: 'O salão',
    size: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1783797407105-8fe9464ec94c?auto=format&fit=crop&w=900&q=75',
    alt: 'Interior de izakaya com lanternas, caligrafia e mesas de madeira',
    caption: 'Os detalhes',
    size: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=75',
    alt: 'Prato de sushi japonês servido com apresentação tradicional',
    caption: 'O sushi',
    size: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1794219776296-64f658bc3a07?auto=format&fit=crop&w=1200&q=75',
    alt: 'Fachada de restaurante japonês tradicional iluminada por lanternas amarelas',
    caption: 'A fachada',
    size: 'wide',
  },
]

export function GallerySection() {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : { initial: 'hidden' as const, whileInView: 'show' as const, viewport: revealOnce }

  return (
    <section id="galeria" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <motion.div className="gallery__head" variants={stagger} {...motionProps}>
          <motion.span className="eyebrow" variants={fadeUp}>
            O restaurante
          </motion.span>
          <motion.p className="gallery__jp jp" variants={fadeUp}>
            日本料理
          </motion.p>
          <motion.h2 id="gallery-title" className="display gallery__title" variants={fadeUp}>
            Um lugar para estar.
          </motion.h2>
          <motion.p className="gallery__intro" variants={fadeUp}>
            Madeira, lanternas e caligrafia: uma atmosfera inspirada nos izakayas tradicionais,
            com a comida japonesa como centro do encontro.
          </motion.p>
        </motion.div>

        <motion.div className="gallery__layout" variants={stagger} {...motionProps}>
          {photos.map((photo) => (
            <motion.figure
              key={photo.caption}
              className={`gallery__photo gallery__photo--${photo.size}`}
              variants={fadeUp}
            >
              <div className="gallery__media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="gallery__img"
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={800}
                />
              </div>
              <figcaption className="gallery__caption">
                <span className="gallery__caption-line" aria-hidden="true" />
                <span className="gallery__caption-text">{photo.caption}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
