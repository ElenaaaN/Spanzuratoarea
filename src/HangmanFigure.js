import React from 'react';
import './styles.css';

const HangmanFigure = ({ wrongGuesses }) => {
  const parts = [
    <div key="head" className="head" />,
    <div key="body" className="body" />,
    <div key="left-arm" className="left-arm" />,
    <div key="right-arm" className="right-arm" />,
    <div key="left-leg" className="left-leg" />,
    <div key="right-leg" className="right-leg" />,
  ];

  return (
    <div className="hangman-container">
      <div className="gallows">
        <div className="pole-vertical" />
        <div className="pole-horizontal" />
        <div className="rope" />
        {parts.slice(0, wrongGuesses)}
      </div>
      <p>Figura spânzurătoare - Greșeli: {wrongGuesses}</p>
    </div>
  );
};

export default HangmanFigure;
