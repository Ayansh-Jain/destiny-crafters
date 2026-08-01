import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Globe, MapPin } from 'lucide-react'
import { theme } from '../theme'

const quickLinks = ['Home', 'Services', 'Benefits', 'About', 'Testimonials', 'FAQs', 'Contact']
const services = ['Vastu Consultation', 'Logo Analysis', 'Ramal Kundali', 'Name Numerology']

export default function Footer() {
  const navigate = useNavigate()
  const year = new Date().getFullYear()

  const handleNav = (label) => {
    const map = {
      'Home': '/#home',
      'Services': '/#services',
      'Benefits': '/#benefits',
      'About': '/#consultant',
      'Testimonials': '/#testimonials',
      'FAQs': '/#faq',
      'Contact': 'http://live.destinycrafters.com/book1on1',
    }
    const href = map[label] || '/'
    if (href.startsWith('/#')) {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(href.slice(2))
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 200)
    } else if (href.startsWith('http')) {
      window.location.href = href
    } else {
      navigate(href)
    }
  }

  const styles = {
    footer: {
      background: theme.colors.darkText,
      color: 'rgba(247, 242, 234, 0.8)',
      paddingTop: '80px',
      paddingBottom:"120px"
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
    },
    topGrid: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
      gap: '48px',
      paddingBottom: '60px',
      borderBottom: '1px solid rgba(214, 123, 45, 0.15)',
    },
    logoArea: {},
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '20px',
    },
    logoSymbol: {
      width: '42px',
      height: '42px',
      background: theme.gradients.orangeBtn,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      boxShadow: '0 4px 12px rgba(214, 123, 45, 0.4)',
    },
    logoText: {
      fontFamily: theme.fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: '#fff',
    },
    logoAccent: { color: theme.colors.accent },
    tagline: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      lineHeight: '1.7',
      color: 'rgba(247, 242, 234, 0.65)',
      marginBottom: '24px',
    },
    social: {
      display: 'flex',
      gap: '12px',
    },
    socialBtn: {
      width: '38px',
      height: '38px',
      borderRadius: '50%',
      background: 'rgba(214, 123, 45, 0.15)',
      border: '1px solid rgba(214, 123, 45, 0.25)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: '16px',
      transition: 'all 0.2s',
    },
    colTitle: {
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      fontWeight: '600',
      color: '#fff',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '20px',
    },
    linkItem: {
      display: 'block',
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: 'rgba(247, 242, 234, 0.65)',
      marginBottom: '10px',
      cursor: 'pointer',
      transition: 'color 0.2s',
      textDecoration: 'none',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '16px',
    },
    contactIcon: {
      color: theme.colors.accent,
      flexShrink: 0,
      marginTop: '2px',
    },
    contactText: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: 'rgba(247, 242, 234, 0.7)',
      lineHeight: '1.5',
    },
    bottom: {
      padding: '24px 0',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px',
    },
    copyright: {
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      color: 'rgba(247, 242, 234, 0.5)',
    },
    legalLinks: {
      display: 'flex',
      gap: '24px',
      alignItems: 'center',
    },
    legalLink: {
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      color: 'rgba(247, 242, 234, 0.5)',
      cursor: 'pointer',
      transition: 'color 0.2s',
      textDecoration: 'none',
    },
    poweredBy: {
      fontFamily: theme.fonts.body,
      fontSize: '12px',
      color: 'rgba(247, 242, 234, 0.4)',
    },
    poweredLink: {
      color: theme.colors.accent,
      textDecoration: 'none',
      fontWeight: '600',
    },
  }

  return (
    <footer style={styles.footer} aria-label="Footer">
      <div style={styles.container}>
        <div style={styles.topGrid} className="footer-grid">
          {/* Company */}
          <div style={styles.logoArea}>
            <div style={styles.logo}>
              <div style={styles.logoSymbol}>🔯</div>
              <span style={styles.logoText}>Destiny<span style={styles.logoAccent}> Crafters</span></span>
            </div>
            <p style={styles.tagline}>
              Helping individuals, families, and businesses create balanced spaces for a prosperous future through Vastu Consultation, Scientific Logo Analysis, Ramal Kundali, and Name Numerology.
            </p>
         
          </div>

          {/* Quick Links */}
          <div>
            <div style={styles.colTitle}>Quick Links</div>
            {quickLinks.map(link => (
              <motion.span
                key={link}
                style={styles.linkItem}
                onClick={() => handleNav(link)}
                whileHover={{ color: theme.colors.accent, x: 4 }}
              >
                {link}
              </motion.span>
            ))}
          </div>

          {/* Services */}
          <div>
            <div style={styles.colTitle}>Services</div>
            {services.map(svc => (
              <motion.span
                key={svc}
                style={styles.linkItem}
                onClick={() => handleNav('Services')}
                whileHover={{ color: theme.colors.accent, x: 4 }}
              >
                {svc}
              </motion.span>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={styles.colTitle}>Contact Us</div>
            <div style={styles.contactItem}>
              <Phone size={16} style={styles.contactIcon} />
              <a href="tel:+919157363129" style={{ ...styles.contactText, textDecoration: 'none', color: 'rgba(247,242,234,0.7)' }}>
                +91 91573 63129
              </a>
            </div>
            <div style={styles.contactItem}>
              <Globe size={16} style={styles.contactIcon} />
              <a href="http://www.destinycrafters.com" target="_blank" rel="noopener noreferrer" style={{ ...styles.contactText, textDecoration: 'none', color: theme.colors.accent }}>
                www.destinycrafters.com
              </a>
            </div>
            <div style={styles.contactItem}>
              <MapPin size={16} style={styles.contactIcon} />
              <span style={styles.contactText}>
                Bokadev, Beside Rajpath Club<br />
                Ahmedabad, Gujarat – 380054
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={styles.bottom} className="footer-bottom">
          <div style={styles.copyright}>
            © {year} Destiny Crafters. All Rights Reserved.
          </div>
          <div style={styles.legalLinks} className="legal-links">
            <Link to="/terms" style={styles.legalLink}>Terms & Conditions</Link>
            <Link to="/privacy" style={styles.legalLink}>Privacy Policy</Link>
            <a href="http://live.destinycrafters.com/book1on1" style={{...styles.legalLink, textDecoration: 'none'}}>Contact Us</a>
          </div>
          <div style={styles.poweredBy}>
            Powered by{' '}
            <a
              href="https://myprofunnels.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.poweredLink}
            >
              MyProFunnels
            </a>
          </div>
        </div>
        
        {/* Disclaimer */}
        <div style={{ marginTop: '24px', padding: '24px 0', borderTop: '1px solid rgba(214, 123, 45, 0.1)', textAlign: 'center', fontSize: '11px', color: 'rgba(247, 242, 234, 0.4)', lineHeight: '1.6' }}>
          This site is not a part of the Facebook website / Google Ads / Facebook Inc / Google Inc. Additionally, This site is NOT endorsed by Facebook / Google in any way. FACEBOOK is a trademark of FACEBOOK, Inc. Google Ads is a Trademark of Google Inc.
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; text-align: center !important; }
          .footer-grid > div { display: flex; flex-direction: column; align-items: center; }
          .footer-bottom { flex-direction: column !important; text-align: center !important; gap: 24px !important; }
          div[style*="align-items: flex-start"] { align-items: center !important; flex-direction: column !important; text-align: center !important; }
          .legal-links { justify-content: center !important; flex-wrap: wrap !important; }
        }
      `}</style>
    </footer>
  )
}
