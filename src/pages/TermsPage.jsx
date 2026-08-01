import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { theme, btnPrimary } from '../theme'

const HERO_BG = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80&auto=format&fit=crop'

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using the services provided by Destiny Crafters ("we", "our", "us"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services. These terms apply to all visitors, users, and others who access or use the service.`,
  },
  {
    title: '2. Services Description',
    content: `Destiny Crafters provides consultation services including Vastu Consultation, Scientific Logo Analysis, Ramal Kundali, and Name Numerology. All services are provided for informational and guidance purposes only. Results and outcomes can vary based on individual circumstances, implementation, and external factors.`,
  },
  {
    title: '3. Client Responsibilities',
    content: `Clients are responsible for providing accurate and complete information required for consultation. Clients must implement recommendations at their own discretion and responsibility. Destiny Crafters is not liable for any decisions made based on the consultation. Clients agree to maintain confidentiality of the consultation content.`,
  },
  {
    title: '4. Booking & Payment',
    content: `Consultation sessions must be booked in advance. Payment terms and fees will be communicated at the time of booking. Destiny Crafters reserves the right to modify pricing with prior notice. Payment must be completed before the consultation session begins.`,
  },
  {
    title: '5. Refund & Cancellation Policy',
    content: `Cancellations made more than 24 hours before the scheduled session may be eligible for a full refund or rescheduling. Cancellations within 24 hours of the session may not be eligible for a refund. No-shows will be charged the full consultation fee. Rescheduling requests must be made at least 12 hours in advance.`,
  },
  {
    title: '6. Disclaimer & Limitation of Liability',
    content: `All consultations are based on ancient traditional knowledge systems and are provided for informational purposes only. Destiny Crafters does not guarantee specific outcomes, results, or improvements. Our services are not a substitute for professional medical, legal, or financial advice. We shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of our services.`,
  },
  {
    title: '7. Privacy',
    content: `All personal information shared during consultations is treated with strict confidentiality. We do not share, sell, or distribute your personal information to third parties without your explicit consent. Please refer to our Privacy Policy for detailed information on data handling.`,
  },
  {
    title: '8. Intellectual Property',
    content: `All content, materials, and methodologies used by Destiny Crafters are proprietary and protected by intellectual property laws. Clients may not reproduce, distribute, or use our consultation materials without prior written consent.`,
  },
  {
    title: '9. Changes to Terms',
    content: `Destiny Crafters reserves the right to modify these Terms and Conditions at any time. We will notify clients of significant changes via email or website notice. Continued use of our services after changes constitutes acceptance of the new terms.`,
  },
  {
    title: '10. Contact',
    content: `For questions regarding these Terms and Conditions, please contact us at:\nPhone: +91 91573 63129\nAddress: Bokadev, Beside Rajpath Club, Ahmedabad, Gujarat – 380054\nWebsite: www.destinycrafters.com`,
  },
]

export default function TermsPage() {
  const styles = {
    hero: {
      position: 'relative',
      height: '360px',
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
      background: 'linear-gradient(135deg, rgba(47,43,40,0.92), rgba(74,55,40,0.88))',
    },
    heroContent: {
      position: 'relative',
      zIndex: 1,
      textAlign: 'center',
      padding: '0 24px',
    },
    tag: {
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
      fontSize: '15px',
      color: 'rgba(247,242,234,0.7)',
    },
    main: {
      background: theme.colors.lightBg,
      padding: '80px 0',
    },
    container: {
      maxWidth: '860px',
      margin: '0 auto',
      padding: '0 24px',
    },
    card: {
      background: '#fff',
      borderRadius: '28px',
      padding: '60px',
      boxShadow: theme.shadows.card,
      border: '1px solid rgba(214, 123, 45, 0.08)',
      marginBottom: '32px',
    },
    lastUpdated: {
      fontFamily: theme.fonts.body,
      fontSize: '13px',
      color: theme.colors.textMuted,
      marginBottom: '32px',
      padding: '12px 16px',
      background: 'rgba(214, 123, 45, 0.07)',
      borderRadius: '10px',
      borderLeft: '3px solid ' + theme.colors.accent,
    },
    sectionTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '12px',
      marginTop: '36px',
    },
    sectionText: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.8',
      whiteSpace: 'pre-line',
    },
    divider: {
      height: '1px',
      background: 'rgba(214, 123, 45, 0.1)',
      margin: '28px 0',
    },
    ctaBox: {
      textAlign: 'center',
      padding: '48px 40px',
      background: theme.gradients.card,
      borderRadius: '24px',
      border: '1px solid rgba(214, 123, 45, 0.1)',
    },
    ctaTitle: {
      fontFamily: theme.fonts.heading,
      fontSize: '26px',
      fontWeight: '700',
      color: theme.colors.darkText,
      marginBottom: '12px',
    },
    ctaText: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      marginBottom: '24px',
    },
  }

  return (
    <>
     

      <div style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroOverlay} />
        <motion.div
          style={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div style={styles.tag}>Legal</div>
          <h1 style={styles.heroTitle}>Terms & <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Conditions</span></h1>
          <p style={styles.heroSub}>Please read these terms carefully before using our services</p>
        </motion.div>
      </div>

      <div style={styles.main}>
        <div style={styles.container}>
          <motion.div
            style={styles.card}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={styles.lastUpdated}>
              📅 Last Updated: July 2026 &nbsp;|&nbsp; Effective Date: July 2026
            </div>

            {sections.map((section, i) => (
              <div key={i}>
                <h2 style={styles.sectionTitle}>{section.title}</h2>
                <p style={styles.sectionText}>{section.content}</p>
                {i < sections.length - 1 && <div style={styles.divider} />}
              </div>
            ))}
          </motion.div>

          <motion.div
            style={styles.ctaBox}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 style={styles.ctaTitle}>Have Questions About These Terms?</h3>
            <p style={styles.ctaText}>Contact us directly and we'll be happy to clarify anything you need.</p>
            <Link to="/contact" style={{ ...btnPrimary, textDecoration: 'none' }}>
              Contact Us →
            </Link>
          </motion.div>
        </div>
      </div>

      <Footer />
    </>
  )
}
