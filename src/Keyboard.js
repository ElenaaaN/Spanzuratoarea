import React from 'react';
import './styles.css';

const Keyboard = ({ onLetterClick, usedLetters, disabled }) => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className="keyboard">
      {letters.map((letter) => (
        <button
          key={letter}
          onClick={() => onLetterClick(letter)}
          disabled={usedLetters.includes(letter) || disabled}
        >
          {letter}
        </button>
      ))}
    </div>
  );
};

export default Keyboard;
