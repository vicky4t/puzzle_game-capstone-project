import React from 'react'

function ResultModal({ isOpen, won, answer, streak, onClose }) {
  if (!isOpen) return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
    }}>
      <div style={{
        backgroundColor: 'var(--bg-white)',
        borderRadius: '16px',
        padding: '32px 28px',
        width: '90%',
        maxWidth: '360px',
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
      }}>
        {/* Emoji */}
        <div style={{ fontSize: '52px', marginBottom: '12px' }}>
          {won ? '🎉' : '😢'}
        </div>

        {/* Title */}
        <div style={{
          fontSize: '24px',
          fontWeight: '700',
          color: 'var(--blue-primary)',
          marginBottom: '8px',
        }}>
          {won ? 'Well Played!' : 'Better Luck Tomorrow!'}
        </div>

        {/* Subtitle */}
        <div style={{
          fontSize: '14px',
          color: 'var(--text-mid)',
          marginBottom: '20px',
        }}>
          {won
            ? 'You guessed the StockLE word!'
            : 'The word was:'}
        </div>

        {/* Answer reveal */}
        <div style={{
          fontSize: '28px',
          fontWeight: '700',
          letterSpacing: '6px',
          color: won ? 'var(--correct)' : 'var(--present)',
          backgroundColor: 'var(--blue-light)',
          padding: '12px 20px',
          borderRadius: '10px',
          marginBottom: '20px',
        }}>
          {answer}
        </div>

        {/* Streak */}
        {won && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            backgroundColor: '#FFF3E0',
            padding: '10px',
            borderRadius: '10px',
            marginBottom: '20px',
          }}>
            <span style={{ fontSize: '20px' }}>🔥</span>
            <span style={{
              fontSize: '15px',
              fontWeight: '600',
              color: 'var(--orange-accent)',
            }}>
              {streak} day streak!
            </span>
          </div>
        )}

        {/* Next puzzle info */}
        <div style={{
          fontSize: '13px',
          color: 'var(--text-mid)',
          marginBottom: '24px',
        }}>
          Come back tomorrow for a new StockLE word!
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: 'var(--blue-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '600',
            fontFamily: 'Poppins, sans-serif',
            cursor: 'pointer',
          }}
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default ResultModal