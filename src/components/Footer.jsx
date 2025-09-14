import React from 'react'

function Footer() {
  return (
    <footer style={{ 
      width: '100%', 
      marginTop: '2rem',
      padding: '1rem', 
      background: '#f5f5f5', 
      textAlign: 'center', 
      position: 'fixed', 
      bottom: 0 
    }}>
      © {new Date().getFullYear()} E-Store. All rights reserved.
    </footer>
  )
}

export default Footer