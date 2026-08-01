import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, MessageCircle, CheckCircle } from 'lucide-react'
import { theme, btnPrimary, btnSecondary } from '../theme'

const HERO_BG = 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600&q=80&auto=format&fit=crop'
const CONSULTANT_IMG = '/a2.jpg'

const trustItems = [
  '✔ Personalized Consultation',
  '✔ Scientific Approach',
  '✔ Online & Offline Sessions',
  '✔ Trusted by Families & Business Owners',
]

const floatingElements = [
  { emoji: '🧭', label: 'Compass', x: -60, y: -40, delay: 0 },
  { emoji: '🏠', label: 'Home', x: 60, y: -60, delay: 0.3 },
  { emoji: '🌸', label: 'Mandala', x: -80, y: 60, delay: 0.6 },
  { emoji: '⭐', label: 'Star', x: 80, y: 40, delay: 0.9 },
]

export default function HeroSection() {
  const navigate = useNavigate()

  const styles = {
    section: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: theme.colors.lightBg,
   
    },
    bg: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${HERO_BG})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      zIndex: 0,
    },
    overlay: {
      position: 'absolute',
      inset: 0,
      background: theme.gradients.heroOverlay,
      zIndex: 1,
    },
    container: {
      position: 'relative',
      zIndex: 2,
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '80px 24px 60px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '60px',
      alignItems: 'center',
      width: '100%',
    },
    tagline: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(214, 123, 45, 0.12)',
      border: '1px solid rgba(214, 123, 45, 0.3)',
      borderRadius: '50px',
      padding: '6px 18px',
      fontSize: '12px',
      fontWeight: '600',
      color: theme.colors.accent,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '20px',
      fontFamily: theme.fonts.body,
    },
    heading: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(38px, 5.5vw, 68px)',
      fontWeight: '800',
      color: theme.colors.darkText,
      lineHeight: '1.15',
      marginBottom: '24px',
      letterSpacing: '-0.5px',
    },
    accentWord: {
      color: theme.colors.accent,
      fontStyle: 'italic',
    },
    subheading: {
      fontFamily: theme.fonts.body,
      fontSize: 'clamp(15px, 1.8vw, 18px)',
      color: theme.colors.textMuted,
      lineHeight: '1.8',
      marginBottom: '40px',
      maxWidth: '520px',
    },
    ctaGroup: {
      display: 'flex',
      gap: '16px',
      flexWrap: 'wrap',
      marginBottom: '48px',
    },
    trustList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },
    trustItem: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.darkText,
      fontWeight: '500',
    },
    rightCol: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
    },
    imageWrapper: {
      position: 'relative',
      width: '420px',
      height: '520px',
      borderRadius: '30px',
      overflow: 'visible',
    },
    consultantImg: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '30px',
      boxShadow: '0 30px 80px rgba(47, 43, 40, 0.25)',
    },
    floatCard: {
      position: 'absolute',
      background: 'rgba(255, 253, 249, 0.92)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(214, 123, 45, 0.2)',
      borderRadius: '16px',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      boxShadow: '0 8px 24px rgba(47, 43, 40, 0.12)',
      fontSize: '13px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      color: theme.colors.darkText,
      whiteSpace: 'nowrap',
    },
    goldDivider: {
      width: '60px',
      height: '4px',
      background: theme.gradients.goldAccent,
      borderRadius: '2px',
      marginBottom: '32px',
    },
  }

  return (
    <section id="home" style={styles.section} aria-label="Hero Section">
      <div style={styles.bg} />
      <div style={styles.overlay} />

      <div style={styles.container} className="hero-container">
        {/* Left Content */}
        <div>
          <motion.div
            style={styles.tagline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            🔯 Ancient Wisdom · Modern Solutions
          </motion.div>

          <motion.h1
            style={styles.heading}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Align Your <span style={styles.accentWord}>Space.</span><br />
            Elevate Your <span style={styles.accentWord}>Success.</span>
          </motion.h1>

          <motion.div
            style={styles.goldDivider}
            initial={{ width: 0 }}
            animate={{ width: '60px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          <motion.p
            style={styles.subheading}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            Discover the power of ancient wisdom with personalized guidance that helps you create harmony, attract prosperity, and live a happier, more balanced life.
          </motion.p>

          <motion.div
            style={styles.ctaGroup}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <motion.button
              style={{ ...btnPrimary, padding: '16px 40px', fontSize: '15px' }}
              onClick={() => window.location.href = 'http://live.destinycrafters.com/book1on1'}
              whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
              whileTap={{ scale: 0.97 }}
            >
              Book 1-on-1 Session <ArrowRight size={17} />
            </motion.button>
           
          </motion.div>

          <motion.div
            style={styles.trustList}
            className="hero-trust-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {trustItems.map((item, i) => (
              <motion.div
                key={i}
                style={styles.trustItem}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65 + i * 0.08 }}
              >
                {item}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Image */}
        <motion.div
          style={styles.rightCol}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div style={styles.imageWrapper} className="hero-img-wrap">
            <motion.img
              src={CONSULTANT_IMG}
              alt="Vastu Consultant"
              style={styles.consultantImg}
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            />

            {/* Floating Badges */}
            <motion.div
              style={{ ...styles.floatCard, top: '20px', left: '-60px' }}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="float-badge"
            >
              🧭 Vastu Expert
            </motion.div>

            <motion.div
              style={{ ...styles.floatCard, bottom: '80px', right: '-55px' }}
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 0.5 }}
              className="float-badge"
            >
              ⭐ 500+ Clients
            </motion.div>

            <motion.div
              style={{ ...styles.floatCard, bottom: '20px', left: '-40px' }}
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 1 }}
              className="float-badge"
            >
              🏠 Trusted Guidance
            </motion.div>

            {/* Decorative ring */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '160px',
              height: '160px',
              border: '2px dashed rgba(214, 123, 45, 0.3)',
              borderRadius: '50%',
              zIndex: -1,
            }} />
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-container {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            text-align: center !important;
          }
          .hero-container > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-container > div:last-child {
            justify-content: center !important;
          }
        }
        @media (max-width: 768px) {
          .hero-container {
            padding: 40px 20px 40px !important;
          }
          .hero-trust-list {
            align-items: center !important;
            width: 100%;
          }
          .hero-img-wrap {
            width: 100% !important;
            max-width: 360px !important;
            height: auto !important;
            aspect-ratio: 4/5;
          }
          .float-badge {
            display: none !important;
          }
        }
      `}</style>
    </section>
  )
}
