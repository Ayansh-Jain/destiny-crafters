// Shared theme tokens used across all components
export const theme = {
  colors: {
    primaryBeige: '#F7F2EA',
    warmWhite: '#FFFDF9',
    accent: '#D67B2D',
    darkText: '#2F2B28',
    gold: '#B8860B',
    lightBg: '#FAF6F1',
    accentDark: '#B5621E',
    textMuted: '#6B6560',
    border: 'rgba(214, 123, 45, 0.2)',
    glassBg: 'rgba(255, 253, 249, 0.85)',
  },
  fonts: {
    heading: "'Playfair Display', serif",
    body: "'Poppins', sans-serif",
  },
  gradients: {
    orangeBtn: 'linear-gradient(135deg, #D67B2D 0%, #E8922A 50%, #B5621E 100%)',
    heroOverlay: 'linear-gradient(135deg, rgba(247, 242, 234, 0.97) 0%, rgba(255, 253, 249, 0.9) 50%, rgba(247, 242, 234, 0.7) 100%)',
    ctaBg: 'linear-gradient(135deg, #2F2B28 0%, #4A3728 50%, #2F2B28 100%)',
    goldAccent: 'linear-gradient(90deg, #B8860B, #D4A017, #B8860B)',
    card: 'linear-gradient(145deg, rgba(255,253,249,0.95), rgba(247,242,234,0.85))',
  },
  shadows: {
    card: '0 8px 32px rgba(47, 43, 40, 0.1), 0 2px 8px rgba(214, 123, 45, 0.08)',
    cardHover: '0 20px 60px rgba(47, 43, 40, 0.15), 0 8px 24px rgba(214, 123, 45, 0.15)',
    btn: '0 4px 20px rgba(214, 123, 45, 0.4)',
    btnHover: '0 8px 30px rgba(214, 123, 45, 0.6)',
    nav: '0 4px 30px rgba(47, 43, 40, 0.12)',
  },
}

export const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 24px',
}

export const sectionPadding = {
  padding: '100px 0',
}

export const btnPrimary = {
  background: 'linear-gradient(135deg, #D67B2D 0%, #E8922A 50%, #B5621E 100%)',
  color: '#fff',
  border: 'none',
  borderRadius: '50px',
  padding: '14px 36px',
  fontSize: '15px',
  fontFamily: "'Poppins', sans-serif",
  fontWeight: '600',
  cursor: 'pointer',
  boxShadow: '0 4px 20px rgba(214, 123, 45, 0.4)',
  transition: 'all 0.3s ease',
  letterSpacing: '0.5px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  textDecoration: 'none',
}

export const btnSecondary = {
  background: 'transparent',
  color: '#2F2B28',
  border: '2px solid #D67B2D',
  borderRadius: '50px',
  padding: '12px 34px',
  fontSize: '15px',
  fontFamily: "'Poppins', sans-serif",
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  letterSpacing: '0.5px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  textDecoration: 'none',
}

export const sectionTitle = {
  fontFamily: "'Playfair Display', serif",
  fontSize: 'clamp(32px, 5vw, 52px)',
  fontWeight: '700',
  color: '#2F2B28',
  lineHeight: '1.2',
  marginBottom: '16px',
}

export const sectionSubtitle = {
  fontFamily: "'Poppins', sans-serif",
  fontSize: 'clamp(15px, 2vw, 18px)',
  color: '#6B6560',
  lineHeight: '1.7',
  maxWidth: '640px',
  margin: '0 auto 60px',
}
