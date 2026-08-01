import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { theme, sectionTitle, sectionSubtitle, btnPrimary } from '../theme'

const benefits = [
  {
    icon: '☯️',
    title: 'Create Harmony',
    desc: 'Bring balance and positivity into your home, workplace, and relationships through expert Vastu guidance.',
    bg: 'linear-gradient(135deg, rgba(184,134,11,0.08), rgba(214,123,45,0.05))',
    border: 'rgba(184, 134, 11, 0.2)',
    img: 'https://i.pinimg.com/vwebp/1200x/83/2c/21/832c2178c9855894d569f16d901f2439.webp',
  },
  {
    icon: '💰',
    title: 'Attract Prosperity',
    desc: 'Enhance opportunities for wealth, business growth, and abundance by aligning your space with positive energy.',
    bg: 'linear-gradient(135deg, rgba(214,123,45,0.1), rgba(184,134,11,0.06))',
    border: 'rgba(214, 123, 45, 0.2)',
    img: 'https://i.pinimg.com/736x/3a/1b/7a/3a1b7a57e556b6cf985556d59b36d71d.jpg',
  },
  {
    icon: '✨',
    title: 'Live Better',
    desc: 'Experience greater peace, clarity, confidence, and success through personalized guidance rooted in ancient wisdom.',
    bg: 'linear-gradient(135deg, rgba(75,55,40,0.08), rgba(214,123,45,0.06))',
    border: 'rgba(75, 55, 40, 0.15)',
    img: 'https://i.pinimg.com/vwebp/736x/9a/ab/ac/9aabac56c514a27cbcc112b5fc220642.webp',
  },
]

const results = [
  'Positive home environment',
  'Better decision making',
  'Improved business confidence',
  'Enhanced workplace productivity',
  'Greater mental clarity',
  'Stronger personal relationships',
  'Better alignment with personal goals',
]

export default function BenefitsSection() {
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
    header: {
      textAlign: 'center',
      marginBottom: '70px',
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
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '28px',
      marginBottom: '80px',
    },
    card: {
      borderRadius: '24px',
      overflow: 'hidden',
      background: '#fff',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.08)',
      display: 'flex',
      flexDirection: 'column',
      textAlign: 'center',
    },
    cardImg: {
      width: '100%',
      height: '180px',
      objectFit: 'cover',
      display: 'block',
    },
    cardBody: {
      padding: '32px 28px',
    },
    cardIcon: {
      fontSize: '40px',
      display: 'block',
      marginBottom: '16px',
    },
    cardTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '24px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '12px',
    },
    cardDesc: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.7',
    },
    resultsSection: {
      background: theme.gradients.card,
      borderRadius: '28px',
      padding: '60px',
      border: '1px solid rgba(214, 123, 45, 0.1)',
      boxShadow: theme.shadows.card,
    },
    resultsTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(24px, 4vw, 38px)',
      fontWeight: '700',
      color: theme.colors.darkText,
      textAlign: 'center',
      marginBottom: '12px',
    },
    resultsSubtitle: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      textAlign: 'center',
      marginBottom: '40px',
      fontStyle: 'italic',
    },
    resultsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '40px',
    },
    resultItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '14px 18px',
      background: 'rgba(214, 123, 45, 0.07)',
      borderRadius: '12px',
      border: '1px solid rgba(214, 123, 45, 0.15)',
    },
    resultText: {
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      fontWeight: '500',
      color: theme.colors.darkText,
    },
  }

  return (
    <section id="benefits" style={styles.section} aria-label="Benefits Section">
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>Life Transformation</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            Transform Every Area <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>of Your Life</span>
          </h2>
          <p style={{ ...sectionSubtitle, textAlign: 'center' }}>
            Experience profound positive changes in all dimensions of your life through our expertly curated consultations.
          </p>
        </motion.div>

        <div style={styles.grid} className="benefits-grid">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              style={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              whileHover={{ y: -10, boxShadow: theme.shadows.cardHover }}
            >
              <motion.img
                src={b.img}
                alt={b.title}
                style={styles.cardImg}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                loading="lazy"
              />
              <div style={styles.cardBody}>
                <span style={styles.cardIcon}>{b.icon}</span>
                <div style={styles.cardTitle}>{b.title}</div>
                <p style={styles.cardDesc}>{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Results Section */}
        <motion.div
          style={styles.resultsSection}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 style={styles.resultsTitle}>
            Results You Can <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Expect</span>
          </h3>
          <p style={styles.resultsSubtitle}>
            After implementing the recommendations, many clients experience improvements in:
          </p>
          <div style={styles.resultsGrid} className="results-grid">
            {results.map((r, i) => (
              <motion.div
                key={r}
                style={styles.resultItem}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <span style={{ color: theme.colors.accent, fontSize: '16px' }}>✦</span>
                <span style={styles.resultText}>{r}</span>
              </motion.div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <motion.button
              style={{ ...btnPrimary, padding: '16px 48px', fontSize: '15px' }}
              onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
              whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
              whileTap={{ scale: 0.97 }}
            >
              Start Your Transformation →
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .benefits-grid { grid-template-columns: 1fr !important; }
          .results-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
