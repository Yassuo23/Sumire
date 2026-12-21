import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { instagramUrl } from '../data/menu'
import { revealOnce } from '../lib/motion'
import sumireLogo from '../assets/sumireLogo.png'

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#galeria', label: 'Fotos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#contato', label: 'Contato' },
]

export function Footer() {
  const reduce = useReducedMotion()
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: revealOnce,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
      }

  return (
    <footer className="footer">
      <motion.div className="container" {...reveal}>
        <div className="footer__inner">
          <a className="footer__brand" href="#inicio" aria-label="Sumire — voltar ao início">
            <img
              src={sumireLogo}
              alt="Sumire"
              className="footer__logo"
              width={200}
              height={80}
              loading="lazy"
              decoding="async"
            />
          </a>

          <nav className="footer__links" aria-label="Navegação do rodapé">
            {links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>

          <a
            className="footer__social"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram oficial do Restaurante Sumire (nova aba)"
          >
            <InstagramIcon size={16} strokeWidth={1.4} />
            <span>Instagram</span>
            <ArrowUpRight size={13} strokeWidth={1.4} aria-hidden="true" />
          </a>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Sumire. Todos os direitos reservados.</p>
          <p className="footer__bottom-jp jp">一期一会</p>
        </div>
      </motion.div>
    </footer>
  )
}
