import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { theme, btnPrimary } from '../theme'

const HERO_BG = 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=1600&q=80&auto=format&fit=crop'

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly, including:\n• Name, phone number, and email address when booking consultations\n• Property details (address, floor plan) for Vastu consultations\n• Birth date and personal details for Numerology and Ramal Kundali services\n• Business information for Logo Analysis services\n• Messages and correspondence through our contact forms\n\nWe may also collect technical data such as IP address, browser type, and usage patterns through standard web analytics tools.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `Your information is used to:\n• Provide and personalize our consultation services\n• Communicate with you about your appointments and consultations\n• Send confirmation and follow-up information\n• Improve our services and user experience\n• Comply with legal obligations\n\nWe do not sell, trade, or otherwise transfer your personal information to outside parties without your consent.`,
  },
  {
    title: '3. Information Security',
    content: `We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All consultation data is stored securely and accessed only by authorized personnel.\n\nWhile we strive to protect your information, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security.`,
  },
  {
    title: '4. Cookies & Tracking',
    content: `Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our website. You can set your browser to refuse cookies, though some features of our website may not function properly without them.\n\nWe may use Google Analytics to understand website traffic patterns. This data is anonymized and used only for improving our services.`,
  },
  {
    title: '5. Third-Party Services',
    content: `We may use trusted third-party service providers to assist in our operations, including:\n• Payment processors for handling transactions\n• Communication tools for video consultations\n• Analytics platforms for website improvement\n\nThese providers have access only to information necessary to perform their functions and are bound by confidentiality obligations.`,
  },
  {
    title: '6. Data Retention',
    content: `We retain your personal information for as long as necessary to provide our services and comply with legal obligations. Consultation records are typically retained for 3 years. You may request deletion of your personal data at any time by contacting us directly.`,
  },
  {
    title: '7. Your Rights',
    content: `You have the right to:\n• Access the personal information we hold about you\n• Request correction of inaccurate information\n• Request deletion of your personal data\n• Withdraw consent for data processing where applicable\n• Receive a copy of your personal data in a portable format\n\nTo exercise any of these rights, please contact us at the details provided below.`,
  },
  {
    title: '8. Children\'s Privacy',
    content: `Our services are not directed to children under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information about a child, please contact us immediately so we can delete such information.`,
  },
  {
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting a notice on our website or sending an email notification. Continued use of our services after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '10. Contact Us',
    content: `For privacy-related questions or to exercise your rights, please contact us:\n📞 Phone: +91 91573 63129\n🌐 Website: www.destinycrafters.com\n📍 Address: Bokadev, Beside Rajpath Club, Ahmedabad, Gujarat – 380054`,
  },
]

export default function PrivacyPage() {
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
          <h1 style={styles.heroTitle}>Privacy <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Policy</span></h1>
          <p style={styles.heroSub}>How we collect, use, and protect your personal information</p>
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
            <h3 style={styles.ctaTitle}>Questions About Your Privacy?</h3>
            <p style={styles.ctaText}>We're committed to protecting your data. Reach out to us for any privacy concerns.</p>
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
