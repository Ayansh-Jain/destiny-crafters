import { motion } from 'framer-motion'
import { theme } from '../theme'

const trustItems = [
  { icon: '🎯', label: 'Personalized Consultation' },
  { icon: '🔬', label: 'Scientific Approach' },
  { icon: '💻', label: 'Online & Offline Sessions' },
  { icon: '🏡', label: 'Trusted Guidance' },
  { icon: '📜', label: 'Traditional Knowledge' },
  { icon: '🔒', label: 'Complete Confidentiality' },
]

export default function TrustStrip() {
  const styles = {
    section: {
      background: theme.colors.darkText,
      padding: '32px 0',
      overflow: 'hidden',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
    },
    track: {
      display: 'flex',
      gap: '48px',
      alignItems: 'center',
    },
    item: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      whiteSpace: 'nowrap',
      flexShrink: 0,
    },
    icon: {
      fontSize: '20px',
    },
    label: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      color: theme.colors.primaryBeige,
      letterSpacing: '0.3px',
    },
    divider: {
      width: '6px',
      height: '6px',
      background: theme.colors.accent,
      borderRadius: '50%',
      flexShrink: 0,
    },
  }

  return (
    <div style={styles.section} aria-label="Trust indicators">
      <div style={styles.container}>
        <motion.div
          style={styles.track}
          animate={{ x: [0, -600] }}
          transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
        >
          {[...trustItems, ...trustItems, ...trustItems].map((item, i) => (
            <div key={i} style={styles.item}>
              {i > 0 && <div style={styles.divider} />}
              <span style={styles.icon}>{item.icon}</span>
              <span style={styles.label}>{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
