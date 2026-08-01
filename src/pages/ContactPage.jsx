import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Phone, Globe, MapPin, Mail, MessageCircle, Send } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingWidgets from '../components/FloatingWidgets'
import { theme, btnPrimary } from '../theme'

const HERO_BG = 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1600&q=80&auto=format&fit=crop'

export default function ContactPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    navigate('/thankyou')
  }

  const styles = {
    hero: {
      position: 'relative',
      height: '380px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    heroBg: {
      position: 'absolute',
      inset: 0,
      backgroundImage: `url(${HERO_BG})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
    heroOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(47,43,40,0.9), rgba(74,55,40,0.85))',
    },
    heroContent: {
      position: 'relative',
      zIndex: 1,
      textAlign: 'center',
      padding: '0 24px',
    },
    heroTag: {
      display: 'inline-block',
      background: 'rgba(214, 123, 45, 0.25)',
      border: '1px solid rgba(214, 123, 45, 0.4)',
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
    heroTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(36px, 5vw, 56px)',
      fontWeight: '800',
      color: '#fff',
      marginBottom: '12px',
    },
    heroSub: {
      fontFamily: theme.fonts.body,
      fontSize: '16px',
      color: 'rgba(247,242,234,0.75)',
    },
    main: {
      background: theme.colors.lightBg,
      padding: '80px 0',
    },
    container: {
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 24px',
      display: 'grid',
      gridTemplateColumns: '1.2fr 1fr',
      gap: '60px',
      alignItems: 'start',
    },
    formCard: {
      background: '#fff',
      borderRadius: '28px',
      padding: '48px',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    formTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '30px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '8px',
    },
    formSub: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      marginBottom: '32px',
    },
    label: {
      display: 'block',
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      fontWeight: '600',
      color: theme.colors.darkText,
      marginBottom: '6px',
      letterSpacing: '0.3px',
    },
    input: {
      width: '100%',
      padding: '13px 16px',
      border: '1.5px solid rgba(214, 123, 45, 0.2)',
      borderRadius: '12px',
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.darkText,
      background: theme.colors.lightBg,
      outline: 'none',
      marginBottom: '20px',
      transition: 'border-color 0.2s',
      boxSizing: 'border-box',
    },
    select: {
      width: '100%',
      padding: '13px 16px',
      border: '1.5px solid rgba(214, 123, 45, 0.2)',
      borderRadius: '12px',
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.darkText,
      background: theme.colors.lightBg,
      outline: 'none',
      marginBottom: '20px',
      cursor: 'pointer',
      boxSizing: 'border-box',
    },
    textarea: {
      width: '100%',
      padding: '13px 16px',
      border: '1.5px solid rgba(214, 123, 45, 0.2)',
      borderRadius: '12px',
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.darkText,
      background: theme.colors.lightBg,
      outline: 'none',
      marginBottom: '24px',
      resize: 'vertical',
      minHeight: '120px',
      boxSizing: 'border-box',
    },
    submitBtn: {
      ...btnPrimary,
      width: '100%',
      justifyContent: 'center',
      padding: '16px',
      fontSize: '15px',
      borderRadius: '14px',
      opacity: sending ? 0.8 : 1,
    },
    infoCard: {
      background: '#fff',
      borderRadius: '28px',
      padding: '40px',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.1)',
      marginBottom: '24px',
    },
    infoTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '24px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '24px',
    },
    contactRow: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      marginBottom: '20px',
      padding: '16px',
      background: theme.colors.lightBg,
      borderRadius: '14px',
    },
    contactIcon: {
      width: '44px',
      height: '44px',
      borderRadius: '12px',
      background: 'rgba(214, 123, 45, 0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: theme.colors.accent,
      flexShrink: 0,
    },
    contactLabel: {
      fontFamily: theme.fonts.body,
      fontSize: '11px',
      fontWeight: '600',
      color: theme.colors.accent,
      textTransform: 'uppercase',
      letterSpacing: '0.8px',
      marginBottom: '4px',
    },
    contactValue: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.darkText,
      fontWeight: '500',
    },
    mapCard: {
      background: '#fff',
      borderRadius: '28px',
      overflow: 'hidden',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    mapPlaceholder: {
      height: '240px',
      background: 'linear-gradient(135deg, rgba(214,123,45,0.08), rgba(184,134,11,0.06))',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
    },
    mapIcon: { fontSize: '48px' },
    mapText: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      textAlign: 'center',
    },
    waBtn: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      width: '100%',
      background: 'linear-gradient(135deg, #25D366, #128C7E)',
      color: '#fff',
      border: 'none',
      borderRadius: '14px',
      padding: '16px',
      fontSize: '15px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      cursor: 'pointer',
      marginTop: '20px',
      boxShadow: '0 6px 20px rgba(37,211,102,0.3)',
    },
  }

  return (
    <>
     

      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroOverlay} />
        <motion.div
          style={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.heroTag}>Get In Touch</div>
          <h1 style={styles.heroTitle}>Contact <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Us</span></h1>
          <p style={styles.heroSub}>Reach out to book your consultation or ask any questions</p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <div style={styles.container} className="contact-container">
          {/* Form */}
          <motion.div
            style={styles.formCard}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={styles.formTitle}>Book Your <span style={{ color: theme.colors.accent }}>Consultation</span></h2>
            <p style={styles.formSub}>Fill out the form and our team will contact you within 24 hours.</p>

            <form onSubmit={handleSubmit}>
              <label style={styles.label}>Full Name *</label>
              <input
                style={styles.input}
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label style={styles.label}>Phone Number *</label>
              <input
                style={styles.input}
                name="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <label style={styles.label}>Email Address</label>
              <input
                style={styles.input}
                name="email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={handleChange}
              />

              <label style={styles.label}>Service Interested In *</label>
              <select
                style={styles.select}
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service...</option>
                <option>Vastu Consultation</option>
                <option>Scientific Logo Analysis</option>
                <option>Ramal Kundali</option>
                <option>Name Numerology</option>
                <option>Not sure yet</option>
              </select>

              <label style={styles.label}>Your Message</label>
              <textarea
                style={styles.textarea}
                name="message"
                placeholder="Tell us about your requirements or concerns..."
                value={form.message}
                onChange={handleChange}
              />

              <motion.button
                type="submit"
                style={styles.submitBtn}
                whileHover={{ scale: 1.03, boxShadow: '0 12px 36px rgba(214,123,45,0.55)' }}
                whileTap={{ scale: 0.97 }}
                disabled={sending}
              >
                {sending ? '⏳ Sending...' : <><Send size={16} /> Submit Consultation Request</>}
              </motion.button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div style={styles.infoCard}>
              <h3 style={styles.infoTitle}>Contact <span style={{ color: theme.colors.accent }}>Information</span></h3>

              {[
                { icon: <Phone size={20} />, label: 'Phone', value: '+91 91573 63129', href: 'tel:+919157363129' },
                { icon: <Globe size={20} />, label: 'Website', value: 'www.destinycrafters.com', href: 'http://www.destinycrafters.com' },
                { icon: <MapPin size={20} />, label: 'Address', value: 'Bokadev, Beside Rajpath Club, Ahmedabad, Gujarat – 380054', href: null },
              ].map((c, i) => (
                <div key={i} style={styles.contactRow}>
                  <div style={styles.contactIcon}>{c.icon}</div>
                  <div>
                    <div style={styles.contactLabel}>{c.label}</div>
                    {c.href ? (
                      <a href={c.href} style={{ ...styles.contactValue, textDecoration: 'none', color: theme.colors.accent }}>{c.value}</a>
                    ) : (
                      <div style={styles.contactValue}>{c.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <motion.button
                style={styles.waBtn}
                onClick={() => window.open('https://wa.me/919157363129?text=Hi%2C%20I%20want%20to%20book%20a%20consultation', '_blank')}
                whileHover={{ scale: 1.03, boxShadow: '0 12px 32px rgba(37,211,102,0.45)' }}
                whileTap={{ scale: 0.97 }}
              >
                💬 Chat on WhatsApp
              </motion.button>
            </div>

            {/* Map Placeholder */}
            <div style={styles.mapCard}>
              <div style={styles.mapPlaceholder}>
                <span style={styles.mapIcon}>🗺️</span>
                <div style={styles.mapText}>
                  Bokadev, Beside Rajpath Club<br />
                  Ahmedabad, Gujarat – 380054
                </div>
                <motion.button
                  style={{ ...btnPrimary, padding: '10px 24px', fontSize: '13px' }}
                  onClick={() => window.open('https://maps.google.com/?q=Rajpath+Club+Bokadev+Ahmedabad', '_blank')}
                  whileHover={{ scale: 1.05 }}
                >
                  Open in Google Maps
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
      <FloatingWidgets />

      <style>{`
        @media (max-width: 900px) {
          .contact-container { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  )
}
