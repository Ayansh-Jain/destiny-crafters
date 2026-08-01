import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { theme, sectionTitle } from '../theme'

const faqs = [
  {
    q: 'Is the consultation available online?',
    a: 'Yes! Both online and offline consultations are available. Our online sessions are conducted via video call, making expert guidance accessible from anywhere in India and abroad.',
  },
  {
    q: 'How long does one consultation typically take?',
    a: 'Typically between 45–90 minutes, depending on the service. Complex Vastu consultations for large properties may take longer. We ensure your session is thorough and not rushed.',
  },
  {
    q: 'Which consultation is right for me?',
    a: 'Our experts will recommend the most suitable consultation after understanding your concerns. Book a call and we\'ll guide you toward the service that best addresses your situation.',
  },
  {
    q: 'Do I need to visit your office in person?',
    a: 'Not necessarily. Online consultations are available and work just as effectively. For on-site Vastu visits, we do travel to your property in Ahmedabad and surrounding areas.',
  },
  {
    q: 'Can businesses and offices also benefit?',
    a: 'Absolutely. Business owners frequently seek consultations for offices, retail shops, factories, branding, and logo analysis. We have guided 150+ businesses toward greater success.',
  },
  {
    q: 'What information do I need to provide?',
    a: 'For Vastu: property floor plan and address. For Numerology: birth name and date. For Logo Analysis: existing logo files. For Ramal Kundali: basic personal information. We\'ll guide you through the preparation.',
  },
  {
    q: 'How do I book a consultation?',
    a: 'Simply click the "Book Consultation" button, fill out the contact form, or call us directly at +91 91573 63129. We\'ll confirm your appointment within 24 hours.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  const styles = {
    section: {
      padding: '100px 0',
      background: theme.colors.primaryBeige,
    },
    container: {
      maxWidth: '860px',
      margin: '0 auto',
      padding: '0 24px',
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px',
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
    item: {
      background: '#fff',
      borderRadius: '16px',
      marginBottom: '12px',
      border: '1px solid rgba(214, 123, 45, 0.1)',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(47, 43, 40, 0.05)',
    },
    question: (isOpen) => ({
      padding: '22px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      fontFamily: theme.fonts.body,
      fontSize: '15px',
      fontWeight: '600',
      color: isOpen ? theme.colors.accent : theme.colors.darkText,
      gap: '16px',
      transition: 'color 0.2s ease',
      background: isOpen ? 'rgba(214, 123, 45, 0.04)' : 'transparent',
    }),
    answer: {
      padding: '0 24px 22px',
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      color: theme.colors.textMuted,
      lineHeight: '1.8',
    },
    chevron: (isOpen) => ({
      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
      transition: 'transform 0.3s ease',
      flexShrink: 0,
      color: theme.colors.accent,
    }),
  }

  return (
    <section id="faq" style={styles.section} aria-label="Frequently Asked Questions">
      <div style={styles.container}>
        <motion.div
          style={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.tag}>FAQ</div>
          <h2 style={{ ...sectionTitle, textAlign: 'center' }}>
            Frequently Asked <span style={{ color: theme.colors.accent, fontStyle: 'italic' }}>Questions</span>
          </h2>
          <p style={{ fontFamily: theme.fonts.body, fontSize: '15px', color: theme.colors.textMuted, textAlign: 'center', marginTop: '12px' }}>
            Everything you need to know before booking your consultation
          </p>
        </motion.div>

        <div>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              style={styles.item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
            >
              <div
                style={styles.question(openIndex === i)}
                onClick={() => toggle(i)}
                role="button"
                aria-expanded={openIndex === i}
              >
                <span>{faq.q}</span>
                <ChevronDown size={20} style={styles.chevron(openIndex === i)} />
              </div>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div style={styles.answer}>{faq.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
