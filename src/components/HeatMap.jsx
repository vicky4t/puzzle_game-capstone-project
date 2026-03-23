import React, { useMemo } from 'react'
import dayjs from 'dayjs'

function HeatMap() {
  const today = dayjs()

  const winHistory = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('stockle_win_history') || '{}')
    } catch {
      return {}
    }
  }, [])

  // Build 365 days array — same YYYY-MM-DD format as getTodayString()
  const days = useMemo(() => {
    return Array.from({ length: 365 }, (_, i) => {
      const date = today.subtract(364 - i, 'day')
      const key  = date.format('YYYY-MM-DD') // same format as getTodayString()
      return {
        date,
        key,
        status: winHistory[key] || 'none',
      }
    })
  }, [winHistory])

  const weeks = useMemo(() => {
    const result = []
    let week = []
    days.forEach((day, i) => {
      week.push(day)
      if (week.length === 7 || i === days.length - 1) {
        result.push(week)
        week = []
      }
    })
    return result
  }, [days])

  const getColor = (status) => {
    if (status === 'won')  return 'var(--correct)'
    if (status === 'lost') return 'var(--present)'
    return 'var(--blue-light)'
  }

  const totalWins = Object.values(winHistory).filter(v => v === 'won').length

  return (
    <div style={{
      width: '100%',
      padding: '10px 0 4px',
    }}>
      {/* Title */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px',
      }}>
        <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-dark)' }}>
          365 Day Activity
        </span>
        <span style={{ fontSize: '11px', color: 'var(--text-mid)' }}>
          🏆 {totalWins} wins
        </span>
      </div>

      {/* Heatmap grid */}
      <div style={{
        display: 'flex',
        gap: '3px',
        overflowX: 'auto',
        paddingBottom: '4px',
      }}>
        {weeks.map((week, wi) => (
          <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {week.map((day, di) => (
              <div
                key={di}
                title={`${day.date.format('DD MMM YYYY')} — ${day.status}`}
                style={{
                  width: '11px',
                  height: '11px',
                  borderRadius: '2px',
                  backgroundColor: getColor(day.status),
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        gap: '12px',
        marginTop: '6px',
        justifyContent: 'flex-end',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: 'var(--blue-light)' }}/>
          <span style={{ fontSize: '10px', color: 'var(--text-mid)' }}>No game</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: 'var(--present)' }}/>
          <span style={{ fontSize: '10px', color: 'var(--text-mid)' }}>Lost</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: 'var(--correct)' }}/>
          <span style={{ fontSize: '10px', color: 'var(--text-mid)' }}>Won</span>
        </div>
      </div>
    </div>
  )
}

export default HeatMap