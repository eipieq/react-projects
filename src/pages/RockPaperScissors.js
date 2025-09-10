import React, { useState } from 'react';
import '../styles/styles.css';

const RockPaperScissors = () => {
    const [playerChoice, setPlayerChoice] = useState('');
    // const [currentValue, functionToChangeIt] = useState('starting value');
    const [computerChoice, setComputerChoice] = useState('');
    const [result, setResult] = useState('');

    const playGame = (playerPick) => {
        const choices = ['rock', 'paper', 'scissors'];
        const computerPick = choices[Math.floor(Math.random() * 3)];

        setPlayerChoice(playerPick);
        setComputerChoice(computerPick);

        if (playerPick === computerPick) {
            setResult("It's a tie!");
        } else if (
            (playerPick === 'rock' && computerPick === 'scissors') ||
            (playerPick === 'paper' && computerPick === 'rock') ||
            (playerPick === 'scissors' && computerPick === 'paper')
        ) {
            setResult("You win!");
        } else {
            setResult("Computer wins!");
        }

        console.log(`Player: ${playerPick}, Computer: ${computerPick}, Result: ${result}`)
    };

    return (
        <div>
            <h1>Rock Paper Scissors</h1>
            <div>
                <button onClick={() => playGame('rock')}>Rock</button>
                <button onClick={() => playGame('paper')}>Paper</button>
                <button onClick={() => playGame('scissors')}>Scissors</button>
            </div>
            {result && (
                <div>
                    <p>You chose: {playerChoice}</p>
                    <p>Computer chose: {computerChoice}</p>
                    <h4>{result}</h4>
                </div>
            )}
        </div>
    );
};

export default RockPaperScissors;