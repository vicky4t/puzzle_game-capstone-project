import React from 'react'

const ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['ENTER','Z','X','C','V','B','N','M','⌫']
]

function Keyboard({ onKey, keyStates }) {
  const getKeyStyle = (key) => {
    const status = keyStates[key]
    const isWide = key === 'ENTER' || key === '⌫'

    const base = {
      height: '56px',
      width: isWide ? '66px' : '36px',
      borderRadius: '6px',
      border: 'none',
      fontSize: isWide ? '12px' : '15px',
      fontWeight: '600',
      fontFamily: 'Poppins, sans-serif',
      cursor: 'pointer',
      transition: 'all 0.15s ease',
      color: '#fff',
    }

    if (status === 'correct') return { ...base, backgroundColor: 'var(--correct)' }
    if (status === 'present') return { ...base, backgroundColor: 'var(--present)' }
    if (status === 'absent')  return { ...base, backgroundColor: 'var(--absent)' }

    return {
      ...base,
      backgroundColor: '#C2D9FF',
      color: 'var(--text-dark)',
    }
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      alignItems: 'center',
      padding: '0 8px 20px',
      width: '100%',
    }}>
      {ROWS.map((row, i) => (
        <div key={i} style={{ display: 'flex', gap: '6px' }}>
          {row.map((key) => (
            <button
              key={key}
              style={getKeyStyle(key)}
              onClick={() => onKey(key)}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

export default Keyboard