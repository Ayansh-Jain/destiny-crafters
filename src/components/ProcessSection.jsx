import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { theme, sectionTitle, sectionSubtitle, btnPrimary } from '../theme'

const steps = [
  {
    step: '01',
    icon: '📅',
    title: 'Book 1-on-1 Session',
    desc: 'Choose a convenient date and time for your personalized session — online or offline.',
  },
  {
    step: '02',
    icon: '💬',
    title: 'Personal Assessment',
    desc: 'We understand your concerns, challenges, and goals through a detailed discussion.',
  },
  {
    step: '03',
    icon: '🔍',
    title: 'Detailed Analysis',
    desc: 'Receive personalized recommendations based on Vastu, Numerology, Logo Analysis, or Ramal Kundali.',
  },
  {
    step: '04',
    icon: '📋',
    title: 'Receive Action Plan',
    desc: 'Get a comprehensive, practical action plan with specific remedies tailored to your situation.',
  },
  {
    step: '05',
    icon: '🌟',
    title: 'Transform Your Space',
    desc: 'Implement the suggestions and experience positive changes in your home, office, and life.',
  },
]

export default function ProcessSection() {
  const navigate = useNavigate()

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.primaryBeige,
    },
    container: {
      maxWidth: '1100px',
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
    timeline: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: '0',
    },
    timelineItem: {
      display: 'flex',
      gap: '40px',
      alignItems: 'flex-start',
      position: 'relative',
      paddingBottom: '40px',
    },
    stepLeft: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flexShrink: 0,
    },
    stepCircle: {
      width: '70px',
      height: '70px',
      borderRadius: '50%',
      background: theme.gradients.orangeBtn,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '26px',
      boxShadow: '0 8px 24px rgba(214, 123, 45, 0.35)',
      flexShrink: 0,
    },
    stepLine: {
      width: '2px',
      flex: 1,
      background: 'linear-gradient(to bottom, rgba(214, 123, 45, 0.4), rgba(214, 123, 45, 0.1))',
      marginTop: '8px',
      minHeight: '40px',
    },
    stepNumber: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      background: theme.colors.darkText,
      color: '#fff',
      width: '22px',
      height: '22px',
      borderRadius: '50%',
      fontSize: '10px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: theme.fonts.body,
    },
    content: {
      background: '#fff',
      borderRadius: '20px',
      padding: '28px',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.08)',
      flex: 1,
      marginBottom: '16px',
    },
    stepTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '8px',
    },
    stepDesc: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.7',
    },
    stepTag: {
      display: 'inline-block',
      background: 'rgba(214, 123, 45, 0.1)',
      borderRadius: '20px',
      padding: '3px 12px',
      fontSize: '11px',
      fontWeight: '600',
      color: theme.colors.accent,
      fontFamily: theme.fonts.body,
      marginBottom: '10px',
    },
    cta: {
      textAlign: 'center',
      marginTop: '20px',
    },
  }

  return (
    <section style={styles.section} id="process" aria-label="How It Works">
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>Simple Process</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            How It <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Works</span>
          </h2>
          <p style={{ ...sectionSubtitle, textAlign: 'center' }}>
            Your journey to a harmonious, prosperous life begins with a simple booking. Here's what to expect.
          </p>
        </motion.div>

        <div style={styles.timeline}>
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              style={styles.timelineItem}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
            >
              <div style={styles.stepLeft}>
                <div style={{ position: 'relative' }}>
                  <div style={styles.stepCircle}>{step.icon}</div>
                  <div style={styles.stepNumber}>{i + 1}</div>
                </div>
                {i < steps.length - 1 && <div style={styles.stepLine} />}
              </div>
              <motion.div
                style={styles.content}
                whileHover={{ scale: 1.02, boxShadow: theme.shadows.cardHover }}
                transition={{ duration: 0.2 }}
              >
                <div style={styles.stepTag}>Step {step.step}</div>
                <div style={styles.stepTitle}>{step.title}</div>
                <p style={styles.stepDesc}>{step.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <div style={styles.cta}>
          <motion.button
            style={{ ...btnPrimary, padding: '16px 48px', fontSize: '15px' }}
            onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
            whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
            whileTap={{ scale: 0.97 }}
          >
            Begin My Journey Today →
          </motion.button>
        </div>
      </div>
    </section>
  )
}
