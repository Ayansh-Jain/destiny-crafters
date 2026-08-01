import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { theme } from '../theme'
import { Timer, ArrowRight, X } from 'lucide-react'

export default function StickyTimerBar() {
  const [timeLeft, setTimeLeft] = useState(15 * 60)
  const [isVisible, setIsVisible] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (timeLeft <= 0) return
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const styles = {
    bar: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(90deg, #2F2B28 0%, #1A1816 100%)',
      color: '#fff',
      zIndex: 2000,
      padding: '10px 24px',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '24px',
      borderTop: '1px solid rgba(214, 123, 45, 0.3)',
    },
    content: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      flexWrap: 'wrap',
      justifyContent: 'center',
      width: '100%',
      maxWidth: '1200px',
    },
    message: {
      fontFamily: theme.fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      color: 'rgba(255,255,255,0.9)'
    },
    highlight: {
      color: theme.colors.accent,
      fontWeight: '700'
    },
    timerBox: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      background: 'rgba(214, 123, 45, 0.2)',
      padding: '4px 12px',
      borderRadius: '6px',
      border: '1px solid rgba(214, 123, 45, 0.4)',
      fontFamily: theme.fonts.heading,
      fontSize: '16px',
      fontWeight: '700',
      color: theme.colors.accent,
      minWidth: '76px',
      justifyContent: 'center',
    },
    btn: {
      background: theme.gradients.orangeBtn,
      color: '#fff',
      border: 'none',
      borderRadius: '50px',
      padding: '8px 20px',
      fontSize: '13px',
      fontFamily: theme.fonts.body,
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      whiteSpace: 'nowrap',
      boxShadow: '0 4px 12px rgba(214, 123, 45, 0.3)',
    },
    close: {
      position: 'absolute',
      right: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: 'rgba(255,255,255,0.5)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      padding: '4px'
    }
  }

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div 
            style={styles.bar}
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="timer-bar"
          >
            <div style={styles.content} className="timer-content">
              <div style={styles.message} className="timer-msg">
                <span>⚡ <span style={styles.highlight}>Limited Time Offer:</span> Get 20% Off Your First Consultation!</span>
              </div>
              
              <div style={styles.timerBox} className="timer-box">
                <Timer size={16} />
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>

              <motion.button 
                style={styles.btn}
                onClick={() => window.location.href = 'http://live.destinycrafters.com/book1on1'}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="timer-btn"
              >
                Claim Offer <ArrowRight size={14} />
              </motion.button>
            </div>

            <button style={styles.close} onClick={() => setIsVisible(false)} aria-label="Close">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        @media (max-width: 768px) {
          .timer-bar {
            padding: 12px 32px 12px 16px !important;
          }
          .timer-content {
            gap: 10px !important;
            flex-direction: row !important;
            flex-wrap: wrap !important;
            justify-content: center !important;
          }
          .timer-msg {
            font-size: 12px !important;
            width: 100%;
            text-align: center;
            justify-content: center;
          }
          .timer-box {
            font-size: 14px !important;
            padding: 4px 10px !important;
          }
          .timer-btn {
            padding: 6px 16px !important;
            font-size: 12px !important;
          }
        }
        :root {
          --timer-height: ${isVisible ? '60px' : '0px'};
        }
        @media (max-width: 768px) {
          :root {
            --timer-height: ${isVisible ? '86px' : '0px'};
          }
        }
      `}</style>
    </>
  )
}
