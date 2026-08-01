import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { theme, sectionTitle, sectionSubtitle, btnPrimary } from '../theme'

const services = [
  {
    img: 'https://i.pinimg.com/736x/b6/0b/3a/b60b3addd1aeee974dae0fcefc1cc6ba.jpg',
    icon: '🏡',
    title: 'Vastu Consultation',
    subtitle: 'Harmonize Your Space',
    desc: 'Optimize the energy flow of your home, office, shop, or commercial property using authentic Vastu principles for health, wealth, and harmony.',
    benefits: ['Better health', 'Career growth', 'Business success', 'Peaceful relationships', 'Positive energy', 'Financial stability'],
    color: 'rgba(184, 134, 11, 0.08)',
    border: 'rgba(184, 134, 11, 0.2)',
  },
  {
    img: 'https://i.pinimg.com/736x/0f/f3/f3/0ff3f312e765766d6f751cf9e63d07e0.jpg',
    icon: '🎨',
    title: 'Scientific Logo Analysis',
    subtitle: 'Empower Your Brand',
    desc: 'Using energy principles and symbolism, receive guidance on whether your existing logo supports your business growth or requires improvements.',
    benefits: ['Startups', 'Businesses', 'Entrepreneurs', 'Professionals', 'Brand alignment'],
    color: 'rgba(214, 123, 45, 0.08)',
    border: 'rgba(214, 123, 45, 0.2)',
  },
  {
    img: 'https://i.pinimg.com/736x/aa/b8/95/aab895baaf3a5802d74ebe08bea09884.jpg',
    icon: '🌌',
    title: 'Ramal Kundali',
    subtitle: 'Reveal Your Destiny',
    desc: 'Gain deep insights into your life\'s journey using the ancient system of Ramal. Understand career opportunities, financial decisions, and personal growth.',
    benefits: ['Career opportunities', 'Financial decisions', 'Relationships', 'Personal growth', 'Future guidance'],
    color: 'rgba(75, 55, 40, 0.08)',
    border: 'rgba(75, 55, 40, 0.2)',
  },
  {
    img: 'https://i.pinimg.com/736x/07/1d/6c/071d6c64f831c379655781ad31a8ffc4.jpg',
    icon: '🔢',
    title: 'Name Numerology',
    subtitle: 'Unlock Your Vibrations',
    desc: 'Your name carries powerful vibrations. Find the most suitable spelling or business name to attract success and positive outcomes.',
    benefits: ['Babies', 'Individuals', 'Business Names', 'Companies', 'Brand Name', 'Dates'],
    color: 'rgba(214, 123, 45, 0.06)',
    border: 'rgba(214, 123, 45, 0.15)',
  },
]

export default function ServicesSection() {
  const navigate = useNavigate()

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.warmWhite,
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
      gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
      gap: '32px',
    },
    card: {
      borderRadius: '24px',
      overflow: 'hidden',
      background: '#fff',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.1)',
      display: 'flex',
      flexDirection: 'column',
    },
    cardImgWrapper: {
      position: 'relative',
      overflow: 'hidden',
    },
    cardImg: {
      width: '100%',
      height: '250px',
      objectFit: 'cover',
      display: 'block',
      transition: 'transform 0.4s ease',
    },
    cardBadge: {
      position: 'absolute',
      top: '16px',
      right: '16px',
      background: 'rgba(255,253,249,0.92)',
      backdropFilter: 'blur(10px)',
      borderRadius: '12px',
      padding: '8px 12px',
      fontSize: '22px',
    },
    cardBody: {
      padding: '28px',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
    cardSubtitle: {
      fontFamily: theme.fonts.body,
      fontSize: '11px',
      fontWeight: '600',
      color: theme.colors.accent,
      letterSpacing: '1.5px',
      textTransform: 'uppercase',
      marginBottom: '8px',
    },
    cardTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '14px',
    },
    cardDesc: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.7',
      marginBottom: '20px',
    },
    benefitsTitle: {
      fontFamily: theme.fonts.body,
      fontSize: '12px',
      fontWeight: '600',
      color: theme.colors.darkText,
      textTransform: 'uppercase',
      letterSpacing: '0.8px',
      marginBottom: '10px',
    },
    benefitsList: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px',
      marginBottom: '24px',
      flex: 1,
    },
    benefitTag: {
      background: 'rgba(214, 123, 45, 0.1)',
      border: '1px solid rgba(214, 123, 45, 0.2)',
      borderRadius: '20px',
      padding: '4px 12px',
      fontSize: '12px',
      fontFamily: theme.fonts.body,
      color: theme.colors.accent,
      fontWeight: '500',
    },
    cardBtn: {
      ...btnPrimary,
      padding: '12px 24px',
      fontSize: '13px',
      width: '100%',
      justifyContent: 'center',
      borderRadius: '12px',
    },
  }

  return (
    <section id="services" style={styles.section} aria-label="Our Services">
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>Expert Services</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            Our Expert <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Consultation Services</span>
          </h2>
          <p style={{ ...sectionSubtitle, textAlign: 'center' }}>
            Whether you're facing career challenges, financial instability, relationship issues, or simply want to improve the energy of your surroundings, our personalized consultations provide practical solutions rooted in ancient wisdom.
          </p>
        </motion.div>

        <div style={styles.grid} className="services-grid">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              style={styles.card}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.12, duration: 0.55 }}
              whileHover={{ y: -10, boxShadow: theme.shadows.cardHover }}
            >
              <div style={styles.cardImgWrapper}>
                <motion.img
                  src={svc.img}
                  alt={svc.title}
                  style={styles.cardImg}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.4 }}
                  loading="lazy"
                />
                <div style={styles.cardBadge}>{svc.icon}</div>
              </div>
              <div style={styles.cardBody}>
                <div style={styles.cardSubtitle} className="card-subtitle">{svc.subtitle}</div>
                <div style={styles.cardTitle} className="card-title">{svc.title}</div>
                <p style={styles.cardDesc}>{svc.desc}</p>
                <div style={styles.benefitsTitle}>Key Benefits</div>
                <div style={styles.benefitsList}>
                  {svc.benefits.map(b => (
                    <span key={b} style={styles.benefitTag}>{b}</span>
                  ))}
                </div>
                <motion.button
                  style={styles.cardBtn}
                  onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
                  whileHover={{ scale: 1.03, boxShadow: '0 8px 28px rgba(214, 123, 45, 0.5)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  Book This Service <ArrowRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .card-subtitle, .card-title { text-align: center !important; justify-content: center !important; }
        }
      `}</style>
    </section>
  )
}
