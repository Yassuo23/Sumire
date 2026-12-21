import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { instagramUrl } from '../data/menu'
import sumireLogo from '../assets/sumireLogo.png'

const links = [
  { href: '#inicio', label: 'Início', jp: '始まり' },
  { href: '#sobre', label: 'Sobre', jp: '想い' },
  { href: '#galeria', label: 'Fotos', jp: '写真' },
  { href: '#experiencia', label: 'Experiência', jp: '体験' },
  { href: '#contato', label: 'Contato', jp: 'ご案内' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="navbar__inner container">
        <a className="brand" href="#inicio" aria-label="Sumire — voltar ao início">
          <img
            src={sumireLogo}
            alt="Sumire"
            className="brand__logo"
            width={160}
            height={64}
            decoding="async"
          />
        </a>

        <nav className="navbar__links" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              <span className="nav-link__jp jp">{link.jp}</span>
              <span className="nav-link__label">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            className="nav-instagram"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir o Instagram oficial do Restaurante Sumire em uma nova aba"
          >
            <InstagramIcon size={17} strokeWidth={1.4} />
            <span>Instagram</span>
          </a>
          <button
            className="navbar__toggle"
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Navegação móvel"
            initial={reduce ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container">
              {links.map((link) => (
                <li key={link.href}>
                  <a className="mobile-menu__link" href={link.href} onClick={() => setMenuOpen(false)}>
                    <span className="mobile-menu__jp jp">{link.jp}</span>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a className="mobile-menu__link" href={instagramUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
                  <span className="mobile-menu__jp jp">写真</span>
                  <span className="mobile-menu__ig">
                    <InstagramIcon size={15} strokeWidth={1.4} /> Instagram
                  </span>
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
