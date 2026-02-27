import React from 'react';
import './styles.css';

const WordDisplay = ({ word, guessedLetters, difficulty }) => {
  const displayedWord = word.split('').map((letter, index) => {
    if (difficulty === 'usor' && (index === 0 || index === word.length - 1)) {
      return letter; // Arată prima și ultima literă în dificultatea UȘOARĂ
    } else if (guessedLetters.includes(letter)) {
      return letter; // Arată literele ghicite
    } else {
      return '_'; // Ascunde literele nevăzute
    }
  });

  return (
    <div className="word-display">
      {displayedWord.join(' ')} {/* Afișează literele sau _ */}
    </div>
  );
};

export default WordDisplay;
