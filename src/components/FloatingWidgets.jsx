import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { theme } from '../theme'

export default function FloatingWidgets() {
  const [showStickyBtn, setShowStickyBtn] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setShowStickyBtn(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const styles = {
    whatsapp: {
      position: 'fixed',
      bottom: 'calc(28px + var(--timer-height, 0px))',
      right: '28px',
      zIndex: 9000,
      transition: 'bottom 0.3s ease',
    },
    waBtn: {
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #25D366, #128C7E)',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '26px',
      boxShadow: '0 8px 24px rgba(37, 211, 102, 0.45)',
    },
    sticky: {
      position: 'fixed',
      bottom: 'calc(28px + var(--timer-height, 0px))',
      left: '28px',
      zIndex: 9000,
      transition: 'bottom 0.3s ease',
    },
    stickyBtn: {
      background: theme.gradients.orangeBtn,
      color: '#fff',
      border: 'none',
      borderRadius: '50px',
      padding: '14px 28px',
      fontSize: '14px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: '0 8px 24px rgba(214, 123, 45, 0.5)',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
  }

  const openWhatsApp = () => {
    window.open('https://wa.me/919157363129?text=Hi%2C%20I%20would%20like%20to%20book%20a%20consultation.', '_blank')
  }

  return (
    <>
      {/* WhatsApp Floating Button */}
      <div style={styles.whatsapp}>
        <motion.button
          style={styles.waBtn}
          onClick={openWhatsApp}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          whileHover={{ scale: 1.15, boxShadow: '0 12px 36px rgba(37, 211, 102, 0.6)' }}
          aria-label="Chat on WhatsApp"
        >
          💬
        </motion.button>
      </div>

      {/* Sticky Book Button */}
      <AnimatePresence>
        {showStickyBtn && (
          <div style={styles.sticky}>
            <motion.button
              style={styles.stickyBtn}
              onClick={() => window.location.href = 'https://live.destinycrafters.com/book1on1'}
              initial={{ opacity: 0, x: -40, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.8 }}
              whileHover={{ scale: 1.06, boxShadow: '0 12px 36px rgba(214, 123, 45, 0.65)' }}
              whileTap={{ scale: 0.96 }}
            >
              📅 Book Consultation
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
