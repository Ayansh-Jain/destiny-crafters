import { motion } from 'framer-motion'
import { theme, sectionTitle } from '../theme'

const images = [
  '/b1.jpg', '/b2.jpg', '/b3.jpg', '/b4.jpg',
  '/b5.jpg', '/b6.jpg', '/b7.jpg', '/b8.jpg',
  '/b9.jpg', '/b10.jpg', '/b11.jpg', '/b12.jpg'
]

export default function GallerySection() {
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
      textAlign: 'center',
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
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '24px',
      marginTop: '48px',
    },
    imgWrapper: {
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(47, 43, 40, 0.1)',
      position: 'relative',
      aspectRatio: '1',
      cursor: 'pointer',
      background: theme.colors.lightBg,
    },
    img: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.5s ease',
    }
  }

  return (
    <section style={styles.section} id="gallery" aria-label="Gallery">
      <div style={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>Gallery</div>
          <h2 style={{ ...sectionTitle }}>
            Glimpses of <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Transformations</span>
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: theme.gradients.goldAccent,
            margin: '20px auto 0',
            borderRadius: '2px',
          }} />
        </motion.div>

        <div style={styles.grid}>
          {images.map((src, i) => (
            <motion.div
              key={src}
              style={styles.imgWrapper}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(214, 123, 45, 0.15)' }}
            >
              <img
                src={src}
                alt={`Gallery Item ${i + 1}`}
                style={styles.img}
                loading="lazy"
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
