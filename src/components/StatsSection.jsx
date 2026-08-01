import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { theme } from '../theme'

const stats = [
  { number: 500, suffix: '+', label: 'Consultations Done', icon: '📊' },
  { number: 300, suffix: '+', label: 'Happy Families', icon: '🏡' },
  { number: 150, suffix: '+', label: 'Businesses Guided', icon: '🏢' },
  { number: 95, suffix: '%', label: 'Client Satisfaction', icon: '⭐' },
]

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsSection() {
  const styles = {
    section: {
      padding: '80px 0',
      background: theme.gradients.ctaBg,
      position: 'relative',
      overflow: 'hidden',
    },
    decorCircle1: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      border: '1px solid rgba(214, 123, 45, 0.15)',
      top: '-150px',
      left: '-100px',
      pointerEvents: 'none',
    },
    decorCircle2: {
      position: 'absolute',
      width: '300px',
      height: '300px',
      borderRadius: '50%',
      border: '1px solid rgba(214, 123, 45, 0.1)',
      bottom: '-100px',
      right: '-80px',
      pointerEvents: 'none',
    },
    container: {
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 24px',
      position: 'relative',
      zIndex: 1,
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
    },
    heading: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(30px, 4vw, 46px)',
      fontWeight: '700',
      color: '#fff',
      marginBottom: '12px',
    },
    sub: {
      fontFamily: theme.fonts.body,
      fontSize: '16px',
      color: 'rgba(247, 242, 234, 0.7)',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '24px',
    },
    card: {
      textAlign: 'center',
      padding: '40px 24px',
      borderRadius: '20px',
      background: 'rgba(255, 253, 249, 0.05)',
      border: '1px solid rgba(214, 123, 45, 0.2)',
      backdropFilter: 'blur(10px)',
    },
    statIcon: {
      fontSize: '36px',
      display: 'block',
      marginBottom: '16px',
    },
    statNumber: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(40px, 5vw, 64px)',
      fontWeight: '800',
      color: theme.colors.accent,
      lineHeight: '1',
      display: 'block',
      marginBottom: '8px',
    },
    statLabel: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      color: 'rgba(247, 242, 234, 0.8)',
      letterSpacing: '0.5px',
    },
  }

  return (
    <section style={styles.section} aria-label="Statistics">
      <div style={styles.decorCircle1} />
      <div style={styles.decorCircle2} />
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 style={styles.heading}>Our Track Record Speaks</h2>
          <p style={styles.sub}>Trusted by hundreds of individuals and businesses across India</p>
        </motion.div>

        <div style={styles.grid} className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              style={styles.card}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, type: 'spring', stiffness: 150 }}
              whileHover={{ scale: 1.05, background: 'rgba(214, 123, 45, 0.1)' }}
            >
              <span style={styles.statIcon}>{stat.icon}</span>
              <span style={styles.statNumber}>
                <AnimatedCounter target={stat.number} suffix={stat.suffix} />
              </span>
              <span style={styles.statLabel}>{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
