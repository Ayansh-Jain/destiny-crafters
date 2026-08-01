import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { theme, sectionTitle, btnPrimary } from '../theme'

const MAIN_COACH_IMG = '/a1.jpg'
const SISTER_COACH_IMG = '/coach.jpg'

const whoFor = [
  'Homeowners', 'Business Owners', 'Entrepreneurs', 'Working Professionals',
  'Students', 'Newly Married Couples', 'Builders', 'Interior Designers',
  'Real Estate Investors', 'Anyone seeking a balanced, prosperous life',
]

const achievements = [
  { num: '10+', label: 'Years Experience' },
  { num: '500+', label: 'Consultations' },
  { num: '95%', label: 'Satisfaction Rate' },
]

export default function AboutSection() {
  const navigate = useNavigate()

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.warmWhite,
      overflow: 'hidden',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
    },
    sectionHeading: {
      textAlign: 'center',
      marginBottom: '80px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '80px',
      alignItems: 'center',
      marginBottom: '100px',
    },
    imageCol: {
      position: 'relative',
    },
    imgWrapper: {
      borderRadius: '30px',
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(47, 43, 40, 0.2)',
    },
    img: {
      width: '100%',
      aspectRatio:"1",
      objectFit: 'cover',
      display: 'block',
    },
    statsRow: {
      display: 'flex',
      gap: '16px',
      position: 'absolute',
      bottom: '-30px',
      left: '20px',
      right: '20px',
    },
    statCard: {
      flex: 1,
      background: '#fff',
      borderRadius: '16px',
      padding: '16px',
      textAlign: 'center',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    statNum: {
      fontFamily: theme.fonts.heading,
      fontSize: '28px',
      fontWeight: '800',
      color: theme.colors.accent,
      display: 'block',
    },
    statLabel: {
      fontFamily: theme.fonts.body,
      fontSize: '11px',
      color: theme.colors.textMuted,
      fontWeight: '500',
    },
    tag: {
      display: 'inline-block',
      background: 'rgba(214, 123, 45, 0.12)',
      border: '1px solid rgba(214, 123, 45, 0.25)',
      borderRadius: '50px',
      padding: '6px 18px',
      fontSize: '12px',
      fontWeight: '600',
      color: theme.colors.accent,
      letterSpacing: '1px',
      textTransform: 'uppercase',
      marginBottom: '16px',
      fontFamily: theme.fonts.body,
    },
    goldDivider: {
      width: '50px',
      height: '3px',
      background: theme.gradients.goldAccent,
      borderRadius: '2px',
      marginBottom: '24px',
    },
    bio: {
      fontFamily: theme.fonts.body,
      fontSize: '15px',
      color: theme.colors.textMuted,
      lineHeight: '1.8',
      marginBottom: '16px',
    },
    whoSection: {
      marginTop: '80px',
      padding: '60px',
      background: theme.gradients.card,
      borderRadius: '28px',
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    whoTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(26px, 4vw, 38px)',
      fontWeight: '700',
      color: theme.colors.darkText,
      textAlign: 'center',
      marginBottom: '8px',
    },
    whoSub: {
      fontFamily: theme.fonts.body,
      fontSize: '15px',
      color: theme.colors.textMuted,
      textAlign: 'center',
      marginBottom: '40px',
    },
    whoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
      gap: '12px',
    },
    whoItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 16px',
      background: '#fff',
      borderRadius: '12px',
      border: '1px solid rgba(214, 123, 45, 0.1)',
      boxShadow: '0 2px 8px rgba(47,43,40,0.06)',
    },
    whoText: {
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      fontWeight: '500',
      color: theme.colors.darkText,
    },
  }

  return (
    <section style={styles.section} id="consultant" aria-label="About the Consultants">
      <div style={styles.container}>
        
        <div style={styles.sectionHeading}>
          <div style={{ ...styles.tag, margin: '0 auto 16px', display: 'block', width: 'fit-content' }}>Our Experts</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            Meet Your <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Guides</span>
          </h2>
        </div>

        {/* First Coach */}
        <motion.div
          style={styles.grid}
          className="about-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-col"
          >
            <h3 style={{ fontFamily: theme.fonts.heading, fontSize: '32px', color: theme.colors.darkText, marginBottom: '8px' }}>
              Lead Consultant
            </h3>
            <div style={styles.goldDivider} />
            <p style={styles.bio}>
              With over a decade of dedicated practice in Vastu Shastra, Numerology, Ramal Kundali, and Scientific Logo Analysis, our lead consultant brings a unique blend of ancient wisdom and contemporary practical application.
            </p>
            <p style={styles.bio}>
              Having guided more than 500 individuals, families, and businesses across India, every consultation is approached with deep respect for the client's situation, lifestyle, and aspirations — providing solutions that are both meaningful and implementable.
            </p>
            <p style={styles.bio}>
              <strong style={{ color: theme.colors.darkText }}>Mission:</strong> To help every individual and organization create environments that support their highest potential — harmonious, prosperous, and aligned with their true purpose.
            </p>

            <div className="mobile-center-btn">
              <motion.button
                style={{ ...btnPrimary, marginTop: '32px', padding: '16px 40px', fontSize: '15px' }}
                onClick={() => window.location.href = 'http://live.destinycrafters.com/book1on1'}
                whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
                whileTap={{ scale: 0.97 }}
              >
                Book 1-on-1 Session →
              </motion.button>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            style={styles.imageCol}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="img-col"
          >
            <div style={styles.imgWrapper}>
              <img
                src={MAIN_COACH_IMG}
                alt="Lead Consultant"
                style={styles.img}
                loading="lazy"
              />
            </div>
            <div style={{ ...styles.statsRow }} className="stats-row">
              {achievements.map((a, i) => (
                <motion.div
                  key={a.label}
                  style={styles.statCard}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 3 + i * 0.5, ease: 'easeInOut', delay: i * 0.3 }}
                >
                  <span style={styles.statNum}>{a.num}</span>
                  <span style={styles.statLabel}>{a.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Second Coach */}
        <motion.div
          style={{...styles.grid, marginBottom: '80px'}}
          className="about-grid reverse-grid"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Left Image (Visual order) */}
          <motion.div
            style={styles.imageCol}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="img-col-2"
          >
            <div style={styles.imgWrapper}>
              <img
                src={SISTER_COACH_IMG}
                alt="45 Devtas Vastu Expert"
                style={styles.img}
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-col-2"
          >
            <h3 style={{ fontFamily: theme.fonts.heading, fontSize: '32px', color: theme.colors.darkText, marginBottom: '8px' }}>
              45 Devtas Vastu Expert
            </h3>
            <div style={styles.goldDivider} />
            <p style={styles.bio}>
              As a specialized expert in the 45 Energy Fields (Devtas) of Vastu Purusha Mandala, she brings profound knowledge in diagnosing energy imbalances at a micro-level.
            </p>
            <p style={styles.bio}>
              Her meticulous approach involves analyzing the subtle energies of a space and prescribing highly precise, non-destructive remedies that restore cosmic balance and unlock abundance. 
            </p>
            <p style={styles.bio}>
              Together, our experts offer a comprehensive, holistic approach to transforming your spaces and elevating your success.
            </p>

            <div className="mobile-center-btn">
              <motion.button
                style={{ ...btnPrimary, marginTop: '24px', padding: '16px 40px', fontSize: '15px' }}
                onClick={() => window.location.href = 'http://live.destinycrafters.com/book1on1'}
                whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
                whileTap={{ scale: 0.97 }}
              >
                Book 1-on-1 Session →
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Who Is This For */}
        <motion.div
          style={styles.whoSection}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={styles.whoTitle}>
            Who Is This <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>For?</span>
          </h3>
          <p style={styles.whoSub}>Our consultations are suitable for everyone who seeks balance and prosperity</p>
          <div style={styles.whoGrid} className="who-grid">
            {whoFor.map((who, i) => (
              <motion.div
                key={who}
                style={styles.whoItem}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ borderColor: theme.colors.accent, scale: 1.03 }}
              >
                <span style={{ color: theme.colors.accent }}>✦</span>
                <span style={styles.whoText} className="who-text">{who}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              style={{ ...btnPrimary, padding: '16px 40px', fontSize: '15px' }}
              onClick={() => window.location.href = 'http://live.destinycrafters.com/book1on1'}
              whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
              whileTap={{ scale: 0.97 }}
            >
              Book 1-on-1 Session
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .mobile-center-btn { display: flex; justify-content: flex-start; }
        
        @media (max-width: 900px) {
          .mobile-center-btn { justify-content: center; width: 100%; }
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; margin-bottom: 60px !important; }
          .stats-row { position: relative !important; bottom: auto !important; left: auto !important; right: auto !important; margin-top: 24px !important; }
          
          /* Force image on top for mobile in the reversed grid */
          .reverse-grid .img-col-2 { order: -1; }
        }
        @media (max-width: 600px) {
          .who-grid { grid-template-columns: 1fr !important; }
          .who-text { font-size: 16px !important; }
          .who-grid > div { padding: 16px 20px !important; }
        }
      `}</style>
    </section>
  )
}
