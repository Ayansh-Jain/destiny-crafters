import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { theme, sectionTitle } from '../theme'

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Homemaker, Ahmedabad',
    img: 'https://i.pinimg.com/1200x/a7/7a/36/a77a36c8b88aefe348c26e032bcbc5c7.jpg',
    text: 'After following the Vastu consultation, there was a noticeable improvement in the atmosphere at home. We feel calmer, more organized, and the family has been getting along much better. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Rajesh Patel',
    role: 'Business Owner, Surat',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&auto=format&fit=crop&facepad=3',
    text: 'The logo analysis helped us redesign our brand identity. We\'ve seen a significant boost in client inquiries since implementing the suggestions. Truly insightful guidance backed by both tradition and logic.',
    rating: 5,
  },
  {
    name: 'Meena Desai',
    role: 'Interior Designer, Mumbai',
    img: 'https://i.pinimg.com/vwebp/1200x/8c/bf/3c/8cbf3c61045afbfef84967915b28e85c.webp',
    text: 'I now incorporate Vastu principles into all my design projects. The consultation gave me practical tools I actually use with clients. The approach is modern, accessible, and very professional.',
    rating: 5,
  },
  {
    name: 'Amit Joshi',
    role: 'Real Estate Investor',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop&facepad=3',
    text: 'The Ramal Kundali session gave me clarity I didn\'t expect. Making business decisions with greater confidence has been a game-changer. The consultation was thorough and respectful of my time.',
    rating: 5,
  },
  {
    name: 'Sunita Agrawal',
    role: 'New Parent, Vadodara',
    img: 'https://i.pinimg.com/736x/c8/64/43/c8644329e4dda178afd73e5d576db121.jpg',
    text: 'We used Name Numerology for our newborn. The whole process was thoughtful, and we felt our choices were guided by both meaning and energy. We couldn\'t be happier with our daughter\'s name!',
    rating: 5,
  },
  {
    name: 'Vivek Shah',
    role: 'Entrepreneur, Ahmedabad',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop&facepad=3',
    text: 'Starting a new business is always nerve-wracking. The Vastu and logo consultation together gave my venture a solid energy foundation. My team is happy, clients love the space, and business is growing!',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(i => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(i => (i + 1) % testimonials.length)

  const getVisible = () => {
    const indices = []
    for (let i = 0; i < 3; i++) {
      indices.push((current + i) % testimonials.length)
    }
    return indices
  }

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.lightBg,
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
      gap: '24px',
      marginBottom: '48px',
    },
    card: {
      background: '#fff',
      borderRadius: '24px',
      padding: '32px',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.08)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
    },
    quote: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.8',
      fontStyle: 'italic',
      flex: 1,
    },
    quoteIcon: {
      fontSize: '36px',
      color: theme.colors.accent,
      fontFamily: theme.fonts.heading,
      lineHeight: '1',
      marginBottom: '-10px',
    },
    person: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
    },
    avatar: {
      width: '52px',
      height: '52px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '2px solid rgba(214, 123, 45, 0.3)',
    },
    name: {
      fontFamily: theme.fonts.body,
      fontSize: '15px',
      fontWeight: '700',
      color: theme.colors.darkText,
    },
    role: {
      fontFamily: theme.fonts.body,
      fontSize: '12px',
      color: theme.colors.textMuted,
    },
    stars: {
      display: 'flex',
      gap: '3px',
    },
    controls: {
      display: 'flex',
      justifyContent: 'center',
      gap: '16px',
      alignItems: 'center',
    },
    navBtn: {
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      border: '2px solid rgba(214, 123, 45, 0.3)',
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: theme.colors.accent,
      transition: 'all 0.2s',
    },
    dots: {
      display: 'flex',
      gap: '8px',
      alignItems: 'center',
    },
    dot: (active) => ({
      width: active ? '24px' : '8px',
      height: '8px',
      borderRadius: '4px',
      background: active ? theme.colors.accent : 'rgba(214, 123, 45, 0.25)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    }),
  }

  const visible = getVisible()

  return (
    <section style={styles.section} id="testimonials" aria-label="Client Testimonials">
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>Client Stories</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            What Our <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Clients Say</span>
          </h2>
        </motion.div>

        <div style={styles.grid} className="testimonial-grid">
          <AnimatePresence mode="wait">
            {visible.map((idx) => {
              const t = testimonials[idx]
              return (
                <motion.div
                  key={idx}
                  style={styles.card}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6, boxShadow: theme.shadows.cardHover }}
                >
                  <div style={styles.stars}>
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Star key={si} size={16} fill={theme.colors.accent} color={theme.colors.accent} />
                    ))}
                  </div>
                  <div style={styles.quoteIcon}>"</div>
                  <p style={styles.quote}>{t.text}</p>
                  <div style={styles.person}>
                    <img src={t.img} alt={t.name} style={styles.avatar} loading="lazy" />
                    <div>
                      <div style={styles.name}>{t.name}</div>
                      <div style={styles.role}>{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <div style={styles.controls}>
          <motion.button
            style={styles.navBtn}
            onClick={prev}
            whileHover={{ background: theme.colors.accent, color: '#fff', borderColor: theme.colors.accent }}
            aria-label="Previous testimonials"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div style={styles.dots}>
            {testimonials.map((_, i) => (
              <div
                key={i}
                style={styles.dot(i === current)}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>

          <motion.button
            style={styles.navBtn}
            onClick={next}
            whileHover={{ background: theme.colors.accent, color: '#fff', borderColor: theme.colors.accent }}
            aria-label="Next testimonials"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .testimonial-grid { grid-template-columns: 1fr !important; }
          .testimonial-grid > div:nth-child(2), .testimonial-grid > div:nth-child(3) { display: none; }
        }
      `}</style>
    </section>
  )
}
