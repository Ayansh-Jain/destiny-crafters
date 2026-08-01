import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Footer from '../components/Footer'
import { theme } from '../theme'

const CONFETTI_COLORS = ['#D67B2D', '#B8860B', '#F7F2EA', '#2F2B28', '#E8922A']

function Confetti() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: `${Math.random() * 10 + 6}px`,
            height: `${Math.random() * 10 + 6}px`,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            left: `${Math.random() * 100}%`,
            top: `-20px`,
            opacity: 0.8,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, Math.random() * 720 - 360],
            opacity: [0.8, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  )
}

export default function ThankYouPage() {
  useEffect(() => {
    // Guard against double-fire from React StrictMode
    if (window._dcCompleteRegFired) return;
    window._dcCompleteRegFired = true;

    if (window.fbq) {
      window.fbq('track', 'CompleteRegistration');
    }

    return () => {
      // Cleanup flag on unmount so it fires again if user revisits
      window._dcCompleteRegFired = false;
    };
  }, []);

  const styles = {
    page: {
      minHeight: '100vh',
      background: theme.colors.lightBg,
      display: 'flex',
      flexDirection: 'column',
    },
    hero: {
      position: 'relative',
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 24px 80px',
      overflow: 'hidden',
    },
    bg: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(135deg, rgba(247,242,234,1) 0%, rgba(255,253,249,1) 50%, rgba(247,242,234,1) 100%)',
    },
    decorRing1: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      border: '1px solid rgba(214, 123, 45, 0.12)',
      borderRadius: '50%',
      top: '-150px',
      right: '-150px',
    },
    decorRing2: {
      position: 'absolute',
      width: '350px',
      height: '350px',
      border: '1px solid rgba(184, 134, 11, 0.1)',
      borderRadius: '50%',
      bottom: '-100px',
      left: '-80px',
    },
    card: {
      position: 'relative',
      zIndex: 1,
      background: '#fff',
      borderRadius: '32px',
      padding: '48px 40px',
      maxWidth: '720px',
      width: '100%',
      textAlign: 'center',
      boxShadow: '0 30px 80px rgba(47, 43, 40, 0.12)',
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    successIcon: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(214,123,45,0.15), rgba(184,134,11,0.1))',
      border: '2px solid rgba(214, 123, 45, 0.3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 24px',
      fontSize: '36px',
    },
    heading: {
      fontFamily: theme.fonts.heading,
      fontSize: 'clamp(28px, 4vw, 40px)',
      fontWeight: '800',
      color: theme.colors.darkText,
      marginBottom: '16px',
    },
    accentText: { color: theme.colors.accent, fontStyle: 'italic' },
    subheading: {
      fontFamily: theme.fonts.body,
      fontSize: '17px',
      color: theme.colors.textMuted,
      lineHeight: '1.7',
      marginBottom: '32px',
    },
    section: {
      textAlign: 'left',
      background: 'rgba(247, 242, 234, 0.5)',
      padding: '24px',
      borderRadius: '20px',
      marginBottom: '24px',
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    sectionTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '20px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    list: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },
    listItem: {
      fontFamily: theme.fonts.body,
      fontSize: '15px',
      color: theme.colors.textMuted,
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      lineHeight: '1.5',
    },
    footerText: {
      fontFamily: theme.fonts.body,
      fontSize: '16px',
      color: theme.colors.darkText,
      fontWeight: '600',
      marginTop: '32px',
      marginBottom: '8px',
    },
    teamText: {
      fontFamily: theme.fonts.heading,
      fontSize: '18px',
      color: theme.colors.accent,
      fontStyle: 'italic',
      fontWeight: '700',
    },
    waBtn: {
      background: 'linear-gradient(135deg, #25D366, #128C7E)',
      color: '#fff',
      border: 'none',
      borderRadius: '14px',
      padding: '16px 24px',
      fontSize: '16px',
      fontFamily: theme.fonts.body,
      fontWeight: '700',
      cursor: 'pointer',
      boxShadow: '0 6px 20px rgba(37,211,102,0.35)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      width: '100%',
      marginTop: '24px',
      textDecoration: 'none',
      letterSpacing: '0.3px',
    },
    infoBox: {
      marginTop: '32px',
      padding: '20px',
      background: 'rgba(214, 123, 45, 0.06)',
      borderRadius: '14px',
      border: '1px solid rgba(214, 123, 45, 0.15)',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    },
    infoText: {
      fontFamily: theme.fonts.body,
      fontSize: '15px',
      color: theme.colors.textMuted,
      lineHeight: '1.6',
    },
  }

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <div style={styles.bg} />
        <Confetti />
        <div style={styles.decorRing1} />
        <div style={styles.decorRing2} />

        <motion.div
          style={styles.card}
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, type: 'spring', stiffness: 120 }}
          className="ty-card"
        >
          {/* Success Icon */}
          <motion.div
            style={styles.successIcon}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, duration: 0.6, type: 'spring', stiffness: 200 }}
          >
            ✅
          </motion.div>

          <motion.h1
            style={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Your Appointment Has Been <span style={styles.accentText}>Successfully Confirmed!</span>
          </motion.h1>

          <motion.p
            style={styles.subheading}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Thank you for choosing Destiny Crafters.<br />
            We're honored to be a part of your journey toward greater success, prosperity, and positive transformation.
          </motion.p>

          <motion.div
            style={styles.section}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <h3 style={styles.sectionTitle}>What's Next?</h3>
            <ul style={styles.list}>
              <li style={styles.listItem}>📅 <span>Check your email or WhatsApp for your appointment details.</span></li>
              <li style={styles.listItem}>🕒 <span>Join the consultation 5 minutes before your scheduled time.</span></li>
              <li style={styles.listItem}>📋 <span>Keep your questions ready to get the most value from your session.</span></li>
            </ul>
          </motion.div>

          <motion.div
            style={styles.section}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <h3 style={styles.sectionTitle}>During Your Consultation, You'll Receive</h3>
            <ul style={styles.list}>
              <li style={styles.listItem}>✨ <span>Personalized Guidance</span></li>
              <li style={styles.listItem}>🏭 <span>Industrial Vastu Remedies</span></li>
              <li style={styles.listItem}>🏡 <span>Residential & Commercial Vastu Insights</span></li>
              <li style={styles.listItem}>🔢 <span>Numerology Recommendations</span></li>
              <li style={styles.listItem}>🌟 <span>Practical Solutions for Growth & Success</span></li>
            </ul>
          </motion.div>

          <motion.div
            style={styles.infoBox}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <h3 style={{ ...styles.sectionTitle, marginBottom: '8px', justifyContent: 'center' }}>Need Assistance?</h3>
            <p style={styles.infoText}>
              📞 <a href="tel:+919157363129" style={{ color: theme.colors.accent, fontWeight: '600', textDecoration: 'none' }}>+91 91573 63129</a>
            </p>
            <p style={styles.infoText}>
              🌐 <a href="https://www.destinycrafters.com" style={{ color: theme.colors.accent, fontWeight: '600', textDecoration: 'none' }}>www.destinycrafters.com</a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          >
            <p style={{ ...styles.footerText, color: theme.colors.textMuted, fontStyle: 'italic', fontWeight: '400', marginTop: '24px' }}>
              💫 Your destiny isn't fixed—it can be crafted with the right guidance.
            </p>
            <p style={styles.footerText}>We look forward to meeting you!</p>
            <p style={styles.teamText}>– Team Destiny Crafters</p>

            <motion.a
              href="https://chat.whatsapp.com/By6A5leK2pDBO1XgcYCLI2"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.waBtn}
              animate={{ boxShadow: ['0 6px 20px rgba(37,211,102,0.35)', '0 12px 35px rgba(37,211,102,0.6)', '0 6px 20px rgba(37,211,102,0.35)'] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              💬 Join Our WhatsApp Community
            </motion.a>
          </motion.div>

        </motion.div>
      </div>

      <Footer />

      <style>{`
        @media (max-width: 600px) {
          .ty-card { padding: 32px 20px !important; }
        }
      `}</style>

    </div>
  )
}
