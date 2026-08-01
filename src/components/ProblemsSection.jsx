import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { theme, sectionTitle, sectionSubtitle, btnPrimary } from '../theme'

const problems = [
  {
    img: 'https://i.pinimg.com/1200x/84/92/42/84924229aedc478709077571c87aaa16.jpg',
    icon: '💸',
    title: 'Financial Instability',
    desc: 'Struggling with financial uncertainty, unexpected losses, or inability to grow your wealth despite hard work.',
  },
  {
    img: 'https://i.pinimg.com/1200x/4a/52/1d/4a521d2030829c7070cff56d1a88cb57.jpg',
    icon: '🚧',
    title: 'Career Obstacles',
    desc: 'Facing stagnation, lack of recognition, or repeated setbacks in your professional growth and advancement.',
  },
  {
    img: 'https://i.pinimg.com/vwebp/1200x/37/eb/86/37eb86959511870512ae5ec82c648911.webp',
    icon: '📉',
    title: 'Business Losses',
    desc: 'Experiencing declining revenue, customer loss, or inability to scale your business to the next level.',
  },
  {
    img: 'https://i.pinimg.com/1200x/af/be/eb/afbeebf69dd7f2c87ce1f4b34e34443f.jpg',
    icon: '💔',
    title: 'Relationship Problems',
    desc: 'Navigating conflicts, misunderstandings, or a lack of harmony in family, romantic, or professional relationships.',
  },
  {
    img: 'https://i.pinimg.com/236x/14/3e/ea/143eea489f9ed6405e0d1df5d0774e38.jpg',
    icon: '🌑',
    title: 'Negative Energy',
    desc: 'Feeling a persistent sense of negativity, bad luck, or heaviness in your home or work environment.',
  },
  {
    img: 'https://i.pinimg.com/736x/8a/63/d8/8a63d8b0f9495b2221d17ac0939232bb.jpg',
    icon: '😔',
    title: 'Lack of Peace',
    desc: 'Experiencing anxiety, restlessness, or an inability to find calm and contentment in daily life.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' } }),
}

export default function ProblemsSection() {
  const navigate = useNavigate()

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.lightBg,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 24px',
    },
    header: {
      textAlign: 'center',
      marginBottom: '64px',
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
      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
      gap: '28px',
    },
    card: {
      borderRadius: '20px',
      overflow: 'hidden',
      background: theme.gradients.card,
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.1)',
      cursor: 'default',
    },
    cardImg: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
      display: 'block',
    },
    cardBody: {
      padding: '24px',
    },
    cardIcon: {
      fontSize: '28px',
      marginBottom: '12px',
      display: 'block',
    },
    cardTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '20px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '10px',
    },
    cardDesc: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.7',
    },
    cta: {
      textAlign: 'center',
      marginTop: '60px',
    },
    ctaText: {
      fontFamily: theme.fonts.body,
      fontSize: '16px',
      color: theme.colors.textMuted,
      marginBottom: '24px',
      fontStyle: 'italic',
    },
  }

  return (
    <section style={styles.section} id="problems" aria-label="Problems We Solve">
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>Common Challenges</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            Are You Facing <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>These Challenges?</span>
          </h2>
          <p style={{ ...sectionSubtitle, textAlign: 'center' }}>
            A personalized consultation can help identify the underlying energetic imbalances and recommend suitable remedies.
          </p>
        </motion.div>

        <div style={styles.grid} className="problems-grid">
          {problems.map((prob, i) => (
            <motion.div
              key={prob.title}
              style={styles.card}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              whileHover={{
                y: -8,
                boxShadow: theme.shadows.cardHover,
                transition: { duration: 0.2 },
              }}
            >
              <img
                src={prob.img}
                alt={prob.title}
                style={styles.cardImg}
                loading="lazy"
              />
              <div style={styles.cardBody}>
                <span style={styles.cardIcon} className="prob-card-icon">{prob.icon}</span>
                <div style={styles.cardTitle} className="prob-card-title">{prob.title}</div>
                <p style={styles.cardDesc}>{prob.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={styles.cta}>
          <p style={styles.ctaText}>
            If yes, a personalized consultation can help identify the underlying energetic imbalances and recommend suitable remedies.
          </p>
          <motion.button
            style={{ ...btnPrimary, padding: '16px 48px', fontSize: '15px' }}
            onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
            whileHover={{ scale: 1.06, boxShadow: '0 12px 40px rgba(214, 123, 45, 0.55)' }}
            whileTap={{ scale: 0.97 }}
          >
            Get Your Solution Today →
          </motion.button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .problems-grid { grid-template-columns: 1fr !important; }
          .prob-card-title { text-align: center !important; }
          .prob-card-icon { text-align: center !important; display: block !important; margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </section>
  )
}
