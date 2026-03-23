import React, { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import Header from "./components/Header";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import ResultModal from "./components/ResultModal";
import HeatMap from "./components/HeatMap";
import { getDailyWord, isValidWord, getTodayString } from "./data/wordList";
import { checkGuess, getKeyStates } from "./utils/gameLogic";

const MAX_GUESSES = 6
const WORD_LENGTH = 5
const TODAY = getTodayString()

// Har din ka alag word — localStorage mein save karo
function getOrSetTodayWord() {
  const savedDate = localStorage.getItem('stockle_word_date')
  const savedWord = localStorage.getItem('stockle_word')

  // Agar aaj ka word already save hai toh wahi use karo
  if (savedDate === TODAY && savedWord) {
    return savedWord
  }

  // Naya din — naya word generate karo aur save karo
  const newWord = getDailyWord()
  localStorage.setItem('stockle_word_date', TODAY)
  localStorage.setItem('stockle_word', newWord)
  return newWord
}

const ANSWER = getOrSetTodayWord()

function App() {
  const [guesses, setGuesses] = useState([]);
  const [results, setResults] = useState([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [streak, setStreak] = useState(0);
  const [shakeRow, setShakeRow] = useState(null);

  useEffect(() => {
    const savedStreak = parseInt(localStorage.getItem("stockle_streak") || "0");
    const lastPlayed = localStorage.getItem("stockle_last_played");
    const savedGuesses = JSON.parse(
      localStorage.getItem("stockle_guesses") || "[]",
    );
    const savedResults = JSON.parse(
      localStorage.getItem("stockle_results") || "[]",
    );
    const savedGameOver = localStorage.getItem("stockle_gameover") === "true";
    const savedWon = localStorage.getItem("stockle_won") === "true";

    setStreak(savedStreak);

    if (lastPlayed === TODAY) {
      setGuesses(savedGuesses);
      setResults(savedResults);
      setGameOver(savedGameOver);
      setWon(savedWon);
      if (savedGameOver) setTimeout(() => setShowModal(true), 500);
    } else {
      localStorage.removeItem("stockle_guesses");
      localStorage.removeItem("stockle_results");
      localStorage.removeItem("stockle_gameover");
      localStorage.removeItem("stockle_won");
    }
  }, []);

  const handleKey = useCallback(
    (key) => {
      if (gameOver) return;

      if (key === "⌫" || key === "Backspace") {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === "ENTER" || key === "Enter") {
        if (currentGuess.length < WORD_LENGTH) {
          toast.error("Word too short!");
          setShakeRow(guesses.length);
          setTimeout(() => setShakeRow(null), 600);
          return;
        }
        if (!isValidWord(currentGuess)) {
          toast.error("Not in word list!");
          setShakeRow(guesses.length);
          setTimeout(() => setShakeRow(null), 600);
          return;
        }

        const result = checkGuess(currentGuess, ANSWER);
        const newGuesses = [...guesses, currentGuess];
        const newResults = [...results, result];

        setGuesses(newGuesses);
        setResults(newResults);
        setCurrentGuess("");

        localStorage.setItem("stockle_guesses", JSON.stringify(newGuesses));
        localStorage.setItem("stockle_results", JSON.stringify(newResults));
        localStorage.setItem("stockle_last_played", TODAY);

        // Save win history for heatmap
        const saveHistory = (status) => {
          const history = JSON.parse(
            localStorage.getItem("stockle_win_history") || "{}",
          );
          history[TODAY] = status;
          localStorage.setItem("stockle_win_history", JSON.stringify(history));
        };

        if (currentGuess === ANSWER) {
          const newStreak = streak + 1;
          setStreak(newStreak);
          setWon(true);
          setGameOver(true);
          saveHistory("won");
          localStorage.setItem("stockle_streak", newStreak.toString());
          localStorage.setItem("stockle_gameover", "true");
          localStorage.setItem("stockle_won", "true");
          setTimeout(() => setShowModal(true), 1600);
          return;
        }

        if (newGuesses.length >= MAX_GUESSES) {
          setGameOver(true);
          saveHistory("lost");
          localStorage.setItem("stockle_streak", "0");
          localStorage.setItem("stockle_gameover", "true");
          localStorage.setItem("stockle_won", "false");
          setStreak(0);
          setTimeout(() => setShowModal(true), 1600);
        }

        return;
      }

      if (/^[A-Za-z]$/.test(key) && currentGuess.length < WORD_LENGTH) {
        setCurrentGuess((prev) => prev + key.toUpperCase());
      }
    },
    [currentGuess, guesses, results, gameOver, streak],
  );

  useEffect(() => {
    const handler = (e) => handleKey(e.key);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleKey]);

  const keyStates = getKeyStates(guesses, results);
  const alreadyPlayed =
    gameOver && localStorage.getItem("stockle_last_played") === TODAY;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "var(--bg-light)",
      }}
    >
      <Header streak={streak} />

      {alreadyPlayed && (
        <div
          style={{
            backgroundColor: "var(--blue-light)",
            color: "var(--blue-dark)",
            textAlign: "center",
            padding: "8px",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          Aaj ka StockLE ho gaya! 🎯 Kal wapas aao!
        </div>
      )}

      <main className="game-layout"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "0",
        }}
      >
        {/* Heatmap — header ke niche */}
        <div
          style={{
            width: "100%",
            padding: "10px 16px",
            backgroundColor: "var(--bg-white)",
            borderBottom: "2px solid var(--blue-light)",
          }}
        >
          <HeatMap />
        </div>

        {/* Game area */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "10px 0",
          }}
        >
          <GameBoard
            guesses={guesses}
            results={results}
            currentGuess={currentGuess}
            currentRow={guesses.length}
            shakeRow={shakeRow}
          />
          <Keyboard onKey={handleKey} keyStates={keyStates} />
        </div>
      </main>

      <ResultModal
        isOpen={showModal}
        won={won}
        answer={ANSWER}
        streak={streak}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}

export default App;
