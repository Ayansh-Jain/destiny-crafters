import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { theme, btnPrimary } from '../theme'

const CTA_BG = 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=80&auto=format&fit=crop'

export default function FinalCTA() {
  const navigate = useNavigate()

  const styles = {
    section: {
      position: 'relative',
      padding: '120px 0',
      overflow: 'hidden',
    },
    bg: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${CTA_BG})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      zIndex: 0,
    },
    overlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(47, 43, 40, 0.93) 0%, rgba(74, 55, 40, 0.90) 100%)',
      zIndex: 1,
    },
    container: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '800px',
      margin: '0 auto',
      padding: '0 24px',
      textAlign: 'center',
    },
    tag: {
      display: 'inline-block',
      background: 'rgba(214, 123, 45, 0.25)',
      border: '1px solid rgba(214, 123, 45, 0.4)',
      borderRadius: '50px',
      padding: '6px 18px',
      fontSize: '12px',
      fontWeight: '600',
      color: theme.colors.accent,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '24px',
      fontFamily: theme.fonts.body,
    },
    heading: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(36px, 5vw, 62px)',
      fontWeight: '800',
      color: '#fff',
      lineHeight: '1.2',
      marginBottom: '20px',
    },
    accentText: {
      color: theme.colors.accent,
      fontStyle: 'italic',
    },
    sub: {
      fontFamily: theme.fonts.body,
      fontSize: 'clamp(15px, 2vw, 18px)',
      color: 'rgba(247, 242, 234, 0.8)',
      lineHeight: '1.7',
      marginBottom: '48px',
    },
    btnGroup: {
      display: 'flex',
      gap: '16px',
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    secondBtn: {
      background: 'rgba(255, 255, 255, 0.1)',
      color: '#fff',
      border: '2px solid rgba(255, 255, 255, 0.4)',
      borderRadius: '50px',
      padding: '14px 38px',
      fontSize: '15px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
    },
    decor: {
      position: 'absolute',
      borderRadius: '50%',
      border: '1px solid rgba(214, 123, 45, 0.15)',
    },
  }

  return (
    <section style={styles.section} aria-label="Final Call to Action">
      <div style={styles.bg} />
      <div style={styles.overlay} />

      {/* Decorative circles */}
      <div style={{ ...styles.decor, width: '400px', height: '400px', top: '-150px', left: '-100px', zIndex: 1 }} />
      <div style={{ ...styles.decor, width: '300px', height: '300px', bottom: '-100px', right: '-80px', zIndex: 1 }} />
      <div style={{ ...styles.decor, width: '200px', height: '200px', top: '50%', right: '10%', zIndex: 1 }} />

      <div style={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.tag}>✨ Take Action Today</div>
          <h2 style={styles.heading}>
            Ready to Transform <br />
            <span style={styles.accentText}>Your Space</span> and Your Life?
          </h2>
          <p style={styles.sub}>
            Take the first step toward harmony, prosperity, and success with personalized expert guidance. Your transformation begins with one consultation.
          </p>

          <div style={styles.btnGroup}>
            <motion.button
              style={{ ...btnPrimary, padding: '18px 52px', fontSize: '16px' }}
              onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
              whileHover={{ scale: 1.07, boxShadow: '0 16px 50px rgba(214, 123, 45, 0.65)' }}
              whileTap={{ scale: 0.97 }}
            >
              Book Consultation Today <ArrowRight size={18} />
            </motion.button>
            <motion.button
              style={styles.secondBtn}
              onClick={() => window.open('tel:+919157363129')}
              whileHover={{ background: 'rgba(255,255,255,0.2)', borderColor: '#fff' }}
              whileTap={{ scale: 0.97 }}
            >
              📞 Call Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
