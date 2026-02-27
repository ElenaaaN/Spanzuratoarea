import React, { useState, useEffect } from 'react';
import HangmanFigure from './HangmanFigure';
import WordDisplay from './WordDisplay';
import Keyboard from './Keyboard';
import './styles.css';

const App = () => {
  const [word, setWord] = useState('HELLO');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [difficulty, setDifficulty] = useState('usor'); // Default: 'usor'

  const generateRandomWord = () => {
    const words = ['COPAC', 'IEPURE', 'URS', 'FLOARE', 'MUNTE'];
    return words[Math.floor(Math.random() * words.length)];
  };

  useEffect(() => {
    if (wrongGuesses >= 6) {
      setGameOver(true);
    }

    if (word.split('').every((letter) => guessedLetters.includes(letter))) {
      setGameWon(true);
    }
  }, [wrongGuesses, guessedLetters, word]);

  const handleLetterClick = (letter) => {
    if (gameOver || gameWon) return;

    if (word.includes(letter)) {
      setGuessedLetters((prev) => [...prev, letter]);
    } else {
      setWrongGuesses((prev) => prev + 1);
    }
  };

  const resetGame = () => {
    setGameOver(false);
    setGameWon(false);
    setWrongGuesses(0);
    setGuessedLetters([]);
    setWord(generateRandomWord());
  };

  return (
    <div className="App">
      <div className="difficulty-selector">
        <label>Alege dificultatea: </label>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          disabled={guessedLetters.length > 0} // Împiedică schimbarea în timpul jocului
        >
          <option value="usor">Ușor</option>
          <option value="greu">Greu</option>
        </select>
      </div>

      <HangmanFigure wrongGuesses={wrongGuesses} />
      <WordDisplay word={word} guessedLetters={guessedLetters} difficulty={difficulty} />
      <Keyboard
        onLetterClick={handleLetterClick}
        usedLetters={guessedLetters}
        disabled={gameOver || gameWon}
      />
      {gameOver && <h2 style={{ color: 'red' }}>Ai pierdut! Cuvântul era: {word}</h2>}
      {gameWon && <h2 style={{ color: 'green' }}>Ai câștigat! Felicitări!</h2>}
      {(gameOver || gameWon) && (
        <button onClick={resetGame} className="reset-btn">
          Reîncearcă
        </button>
      )}
    </div>
  );
};

export default App;
