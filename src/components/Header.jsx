import React from 'react'

function Header({ streak }) {
  return (
    <div style={{ width: '100%', backgroundColor: 'var(--bg-white)', borderBottom: '2px solid var(--blue-light)' }}>
      
      {/* Top bar */}
      <header style={{
        width: '100%',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img
            src="https://bluestock.in/static/assets/logo/logo.webp"
            alt="Bluestock"
            style={{ height: '28px', objectFit: 'contain' }}
          />
          <div>
            <div style={{
              fontSize: '18px',
              fontWeight: '700',
              color: 'var(--blue-primary)',
              lineHeight: 1,
            }}>
              StockLE
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-mid)' }}>
              by Bluestock Fintech
            </div>
          </div>
        </div>

        {/* Streak */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: 'var(--blue-light)',
          padding: '6px 14px',
          borderRadius: '20px',
        }}>
          <span style={{ fontSize: '18px' }}>🔥</span>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--blue-dark)' }}>
            {streak} day streak
          </span>
        </div>
      </header>

      {/* Color hint bar — always visible */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        padding: '8px 20px 10px',
        borderTop: '1px solid var(--blue-light)',
      }}>

        {/* Blue */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '18px', height: '18px',
            backgroundColor: 'var(--correct)',
            borderRadius: '4px',
          }}/>
          <span style={{ fontSize: '11px', color: 'var(--text-mid)', fontWeight: '500' }}>
            Sahi jagah
          </span>
        </div>

        {/* Orange */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '18px', height: '18px',
            backgroundColor: 'var(--present)',
            borderRadius: '4px',
          }}/>
          <span style={{ fontSize: '11px', color: 'var(--text-mid)', fontWeight: '500' }}>
            Galat jagah
          </span>
        </div>

        {/* Dark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{
            width: '18px', height: '18px',
            backgroundColor: 'var(--absent)',
            borderRadius: '4px',
          }}/>
          <span style={{ fontSize: '11px', color: 'var(--text-mid)', fontWeight: '500' }}>
            Nahi hai
          </span>
        </div>

      </div>
    </div>
  )
}

export default Header