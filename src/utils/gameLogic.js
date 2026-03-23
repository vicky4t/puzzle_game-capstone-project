// Returns result array for a guessed word vs the answer
// Each letter gets: "correct", "present", or "absent"
export function checkGuess(guess, answer) {
  const result = Array(5).fill("absent");
  const answerArr = answer.split("");
  const guessArr = guess.split("");
  const answerCount = {};

  // First pass — mark correct positions
  guessArr.forEach((letter, i) => {
    if (letter === answerArr[i]) {
      result[i] = "correct";
      answerArr[i] = null;
    }
  });

  // Second pass — mark present (wrong position)
  guessArr.forEach((letter, i) => {
    if (result[i] === "correct") return;
    const idx = answerArr.indexOf(letter);
    if (idx !== -1) {
      result[i] = "present";
      answerArr[idx] = null;
    }
  });

  return result;
}

// Build keyboard key states from all guesses so far
export function getKeyStates(guesses, results) {
  const states = {};
  guesses.forEach((guess, gi) => {
    guess.split("").forEach((letter, li) => {
      const current = states[letter];
      const next = results[gi][li];
      // Priority: correct > present > absent
      if (current === "correct") return;
      if (current === "present" && next !== "correct") return;
      states[letter] = next;
    });
  });
  return states;
}