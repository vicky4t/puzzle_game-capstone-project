import React, { useEffect, useRef } from 'react'
import Tile from './Tile'

const ROWS = 6
const COLS = 5

function GameBoard({ guesses, results, currentGuess, currentRow, shakeRow }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      padding: '20px 0',
      alignItems: 'center',
    }}>
      {Array.from({ length: ROWS }).map((_, rowIdx) => {
        const isShaking = shakeRow === rowIdx

        if (rowIdx < guesses.length) {
          return (
            <div key={rowIdx} className={isShaking ? 'shake' : ''} style={{ display: 'flex', gap: '8px' }}>
              {guesses[rowIdx].split('').map((letter, colIdx) => (
                <Tile
                  key={colIdx}
                  letter={letter}
                  status={results[rowIdx][colIdx]}
                  flipDelay={colIdx * 100}
                />
              ))}
            </div>
          )
        }

        if (rowIdx === currentRow) {
          const letters = currentGuess.padEnd(5, ' ').split('')
          return (
            <div key={rowIdx} className={isShaking ? 'shake' : ''} style={{ display: 'flex', gap: '8px' }}>
              {letters.map((letter, colIdx) => (
                <Tile
                  key={colIdx}
                  letter={letter.trim()}
                  isActive={colIdx === currentGuess.length - 1}
                />
              ))}
            </div>
          )
        }

        return (
          <div key={rowIdx} style={{ display: 'flex', gap: '8px' }}>
            {Array.from({ length: COLS }).map((_, colIdx) => (
              <Tile key={colIdx} />
            ))}
          </div>
        )
      })}
    </div>
  )
}

export default GameBoard