import React from 'react'

function Tile({ letter, status, isActive, flipDelay = 0 }) {
  const getStyle = () => {
    if (status === 'correct') return {
      backgroundColor: 'var(--correct)',
      color: '#fff',
      borderColor: 'var(--correct)',
      animation: `flip 0.4s ease ${flipDelay}ms both`,
    }
    if (status === 'present') return {
      backgroundColor: 'var(--present)',
      color: '#fff',
      borderColor: 'var(--present)',
      animation: `flip 0.4s ease ${flipDelay}ms both`,
    }
    if (status === 'absent') return {
      backgroundColor: 'var(--absent)',
      color: '#fff',
      borderColor: 'var(--absent)',
      animation: `flip 0.4s ease ${flipDelay}ms both`,
    }
    if (isActive) return {
      borderColor: 'var(--blue-primary)',
      backgroundColor: 'var(--bg-white)',
      color: 'var(--text-dark)',
    }
    return {
      borderColor: '#ccc',
      backgroundColor: 'var(--bg-white)',
      color: 'var(--text-dark)',
    }
  }

  return (
    <div style={{
      width: '58px',
      height: '58px',
      border: '2px solid',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
      fontWeight: '700',
      fontFamily: 'Poppins, sans-serif',
      transition: 'border-color 0.1s ease',
      transform: letter && !status ? 'scale(1.08)' : 'scale(1)',
      ...getStyle()
    }}>
      {letter}
    </div>
  )
}

export default Tile