import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { theme } from '../theme'

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'Services', href: '/#services' },
  { label: 'Benefits', href: '/#benefits' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Book 1-on-1', href: 'https://live.destinycrafters.com/book1on1' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    if (href.startsWith('/#')) {
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          const el = document.getElementById(href.slice(2))
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }, 300)
      } else {
        const el = document.getElementById(href.slice(2))
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate(href)
    }
  }

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(255, 253, 249, 0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      boxShadow: scrolled ? theme.shadows.nav : 'none',
      borderBottom: scrolled ? '1px solid rgba(214, 123, 45, 0.1)' : 'none',
    },
    inner: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
      height: '76px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    logo: {
      fontFamily: theme.fonts.heading,
      fontSize: '24px',
      fontWeight: '700',
      color: theme.colors.darkText,
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    logoAccent: {
      color: theme.colors.accent,
    },
    logoSymbol: {
      width: '36px',
      height: '36px',
      background: theme.gradients.orangeBtn,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      boxShadow: '0 4px 12px rgba(214, 123, 45, 0.4)',
    },
    links: {
      display: 'flex',
      alignItems: 'center',
      gap: '32px',
      listStyle: 'none',
    },
    link: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      color: scrolled ? theme.colors.darkText : theme.colors.darkText,
      cursor: 'pointer',
      transition: 'color 0.2s ease',
      position: 'relative',
      padding: '4px 0',
    },
    ctaBtn: {
      background: theme.gradients.orangeBtn,
      color: '#fff',
      border: 'none',
      borderRadius: '50px',
      padding: '10px 24px',
      fontSize: '13px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: theme.shadows.btn,
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
    },
    hamburger: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: theme.colors.darkText,
      display: 'none',
      padding: '8px',
    },
    mobileMenu: {
      position: 'fixed',
      top: '76px',
      left: 0,
      right: 0,
      background: 'rgba(255, 253, 249, 0.98)',
      backdropFilter: 'blur(20px)',
      padding: '24px',
      boxShadow: '0 20px 60px rgba(47,43,40,0.15)',
      zIndex: 999,
      borderBottom: '2px solid rgba(214, 123, 45, 0.15)',
    },
    mobileLink: {
      display: 'block',
      padding: '14px 0',
      fontFamily: theme.fonts.body,
      fontSize: '16px',
      fontWeight: '500',
      color: theme.colors.darkText,
      borderBottom: '1px solid rgba(214, 123, 45, 0.1)',
      cursor: 'pointer',
      transition: 'color 0.2s ease',
    },
    mobileCta: {
      display: 'block',
      width: '100%',
      marginTop: '20px',
      background: theme.gradients.orangeBtn,
      color: '#fff',
      border: 'none',
      borderRadius: '50px',
      padding: '14px 24px',
      fontSize: '15px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: theme.shadows.btn,
      textAlign: 'center',
    },
  }

  return (
    <>
      <motion.nav
        style={styles.nav}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div style={styles.inner}>
          <button onClick={() => handleNav('/#home')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <div style={styles.logo}>
              <div style={styles.logoSymbol}>🔯</div>
              <span>Destiny<span style={styles.logoAccent}> Crafters</span></span>
            </div>
          </button>

          {/* Desktop Nav */}
          <ul style={{ ...styles.links, '@media(max-width:768px)': { display: 'none' } }} className="desktop-nav">
            {navLinks.map(link => (
              <li key={link.label}>
                <motion.span
                  style={styles.link}
                  onClick={() => handleNav(link.href)}
                  whileHover={{ color: theme.colors.accent }}
                >
                  {link.label}
                </motion.span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <motion.button
              style={styles.ctaBtn}
              whileHover={{ scale: 1.05, boxShadow: theme.shadows.btnHover }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNav('/contact')}
              className="desktop-cta"
            >
              <Phone size={14} />
              Book Consultation
            </motion.button>
            <button
              style={{ ...styles.hamburger, display: 'flex' }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="hamburger-btn"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            style={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="mobile-menu"
          >
            {navLinks.map(link => (
              <span
                key={link.label}
                style={styles.mobileLink}
                onClick={() => handleNav(link.href)}
              >
                {link.label}
              </span>
            ))}
            <button
              style={styles.mobileCta}
              onClick={() => handleNav('/contact')}
            >
              📞 Book Consultation Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
          .mobile-menu { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
        }
      `}</style>
    </>
  )
}
