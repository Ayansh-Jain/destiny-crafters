import { aspectRatio, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { theme, sectionTitle, btnPrimary } from '../theme'

const WHY_IMG = '/a1.jpg'

const reasons = [
  { icon: '📜', title: 'Ancient Wisdom', desc: 'Consultations based on time-tested principles that have guided generations.' },
  { icon: '🔬', title: 'Scientific Approach', desc: 'We blend traditional knowledge with practical, evidence-based methods.' },
  { icon: '🎯', title: 'Personalized Guidance', desc: 'Every recommendation is tailored to your unique situation and goals.' },
  { icon: '🔒', title: 'Complete Confidentiality', desc: 'Your personal information and consultation remain fully private and secure.' },
  { icon: '🌐', title: 'Online & Offline', desc: 'Flexible consultation options that fit your lifestyle and schedule.' },
]

export default function WhyChooseUs() {
  const navigate = useNavigate()

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.primaryBeige,
      overflow: 'hidden',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '80px',
      alignItems: 'center',
    },
    imgWrapper: {
      position: 'relative',
      borderRadius: '30px',
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(47, 43, 40, 0.2)',
    },
    img: {
      width: '100%',
      aspectRatio: "1",
      objectFit: 'cover',
      display: 'block',
    },
    imgOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(47,43,40,0.5) 0%, transparent 60%)',
    },
    imgBadge: {
      position: 'absolute',
      bottom: '30px',
      left: '30px',
      background: 'rgba(255,253,249,0.95)',
      backdropFilter: 'blur(15px)',
      borderRadius: '20px',
      padding: '16px 24px',
      boxShadow: '0 8px 24px rgba(47,43,40,0.15)',
    },
    badgeNumber: {
      fontFamily: theme.fonts.heading,
      fontSize: '36px',
      fontWeight: '800',
      color: theme.colors.accent,
      display: 'block',
      lineHeight: '1',
    },
    badgeText: {
      fontFamily: theme.fonts.body,
      fontSize: '12px',
      fontWeight: '500',
      color: theme.colors.textMuted,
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
    reasonItem: {
      display: 'flex',
      gap: '16px',
      alignItems: 'flex-start',
      padding: '16px 0',
      borderBottom: '1px solid rgba(214, 123, 45, 0.1)',
    },
    reasonIcon: {
      fontSize: '24px',
      flexShrink: 0,
      marginTop: '2px',
    },
    reasonTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '18px',
      fontWeight: '600',
      color: theme.colors.darkText,
      marginBottom: '4px',
    },
    reasonDesc: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.6',
    },
    goldDivider: {
      width: '50px',
      height: '3px',
      background: theme.gradients.goldAccent,
      borderRadius: '2px',
      marginBottom: '24px',
    },
  }

  return (
    <section id="about" style={styles.section} aria-label="Why Choose Destiny Crafters">
      <div style={styles.container} className="why-container">
        {/* Left Image */}
        <motion.div
          style={styles.imgWrapper}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={WHY_IMG}
            alt="Luxury Interior - Vastu Consultation"
            style={styles.img}
            loading="lazy"
          />
          <div style={styles.imgOverlay} />
          <motion.div
            style={styles.imgBadge}
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
          >
            <span style={styles.badgeNumber}>500+</span>
            <span style={styles.badgeText}>Happy Clients</span>
          </motion.div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div style={styles.tag}>Why Choose Us</div>
          <h2 style={{ ...sectionTitle, marginBottom: '12px' }}>
            Ancient <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Wisdom.</span><br />
            Modern <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Solutions.</span>
          </h2>
          <div style={styles.goldDivider} />
          <p style={{ fontFamily: theme.fonts.body, fontSize: '15px', color: theme.colors.textMuted, lineHeight: '1.7', marginBottom: '32px' }}>
            We combine traditional knowledge with practical consultation to provide guidance that is relevant for today's lifestyle — helping you improve every area of your life.
          </p>

          <div>
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                style={styles.reasonItem}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <span style={styles.reasonIcon}>{reason.icon}</span>
                <div>
                  <div style={styles.reasonTitle}>{reason.title}</div>
                  <div style={styles.reasonDesc}>{reason.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mobile-center-btn">
            <motion.button
              style={{ ...btnPrimary, marginTop: '40px', padding: '16px 40px', fontSize: '15px' }}
              onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
              whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
              whileTap={{ scale: 0.97 }}
            >
              Book 1-on-1 Session →
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style>{`
        .mobile-center-btn { display: flex; justify-content: flex-start; }

        @media (max-width: 900px) {
          .mobile-center-btn { justify-content: center; width: 100%; text-align: center; }
          .why-container {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  )
}
