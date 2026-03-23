# StockLE 🟦

> A daily finance word puzzle game — built as my capstone project at Bluestock Fintech.

---

## What is this?

So basically I was assigned to build a puzzle game during my SDE internship at Bluestock Fintech. I thought — why not make something that actually fits the fintech theme? That's how StockLE came to life.

It's a Wordle-style game but every word is finance/stock market related. You get 6 chances to guess a 5-letter finance word. Simple concept, but building it from scratch taught me a lot.

---

## How to play

1. Type any 5-letter word and press **Enter**
2. Look at the colors:
   - 🟦 **Blue** → Right letter, right position
   - 🟧 **Orange** → Right letter, wrong position
   - ⬛ **Dark** → Letter not in the word
3. Use the hints to make a smarter next guess
4. You have 6 tries — good luck!

A new word drops every day. Come back tomorrow for a fresh one.

---

## Features

- Daily word that changes every day automatically
- 6 attempts with color feedback on every guess
- On-screen keyboard + physical keyboard both work
- Streak counter — tracks how many days in a row you've won
- 365-day activity heatmap (GitHub style) — shows your full year history
- Game progress saves on reload — close the tab, come back, it's still there
- If you already played today, it tells you to come back tomorrow
- Shake animation when you type an invalid word
- Flip animation when tiles reveal after a guess
- Color hint guide always visible in the header
- Works on mobile too
- No internet needed after first load — fully offline

---

## Tech stack

I used React with Vite because CRA felt too slow honestly. Rest of the stack:

```
React 18
Vite
dayjs          (for the heatmap date logic)
react-hot-toast (for error messages)
localStorage   (no backend — all data lives in the browser)
CSS variables  (for Bluestock brand colors)
Poppins font   (Bluestock's primary font)
```

---

## Project structure

```
src/
├── App.jsx                  # main game controller — all state lives here
├── main.jsx                 # entry point
│
├── components/
│   ├── Header.jsx           # logo, streak, color hint guide
│   ├── GameBoard.jsx        # the 6x5 grid of tiles
│   ├── Tile.jsx             # single letter tile with flip animation
│   ├── Keyboard.jsx         # on-screen keyboard
│   ├── ResultModal.jsx      # win/lose popup
│   └── HeatMap.jsx          # 365-day activity heatmap
│
├── data/
│   └── wordList.js          # 65 finance words + daily word logic
│
├── utils/
│   └── gameLogic.js         # checkGuess() and getKeyStates()
│
└── styles/
    └── global.css           # brand colors, fonts, animations
```

---

## How the core logic works

**Daily word selection**
Every day a different word gets picked based on the date difference from a fixed start date. The word gets saved to localStorage so it stays the same even if you reload.

```js
function getDailyWord() {
  const start = new Date(2024, 0, 1)
  const today = new Date()
  const diff  = Math.floor((today - start) / (1000 * 60 * 60 * 24))
  return WORD_LIST[diff % WORD_LIST.length]
}
```

**Guess checking (two-pass algorithm)**
This was the trickiest part. You can't just check letters one by one because of duplicate letters. So it does two passes:

```js
// Pass 1 — find exact matches first
// Pass 2 — find letters in wrong position
```

First pass marks all correct positions. Second pass checks remaining letters for presence. This handles duplicates correctly.

**localStorage keys used**
```
stockle_word          — today's word
stockle_word_date     — date when word was set
stockle_guesses       — array of submitted guesses
stockle_results       — array of result arrays
stockle_gameover      — whether game ended
stockle_won           — whether player won
stockle_last_played   — today's date string
stockle_streak        — current win streak count
stockle_win_history   — object with date keys for heatmap
```

---

## Run it locally

```bash
# clone or download the project
cd stockle

# install dependencies
npm install

# start dev server
npm run dev
```

Open `http://localhost:5173` and you're good to go.

---

## What I learned

Honestly this project taught me more than I expected:

- React state management — managing multiple states that depend on each other was confusing at first but made sense once I planned it properly
- useCallback and useEffect — understanding when and why to use them
- localStorage — how to persist data without any backend
- Two-pass algorithms — the guess checker logic was the most interesting problem
- CSS animations — the flip and shake effects were fun to implement
- Date handling bugs — spent way too long debugging a `getMonth()` off-by-one error 😅

---

## Brand guidelines followed

Built following Bluestock's official brand guide:

- Primary color: `#414BEA`
- Dark blue: `#190482`
- Light blue: `#D9E2FF`
- Accent orange: `#F05537`
- Font: Poppins (primary), Open Sans (secondary)
- Icons: Bootstrap Icons / Font Awesome

---

## What I'd improve with more time

- Add more words (currently 65, need 500+)
- Write proper unit tests with Jest
- Optimize bundle size
- Add social sharing (share your result grid)
- PWA support so it's installable on phone

---

## Internship details

**Company:** Bluestock Fintech  
**Role:** SDE Intern  
**Project:** Capstone — Puzzle Game  
**Submitted:** March 2026

---

*Made with a lot of debugging and songs — Prashant Girge*