import React, { useState, useEffect } from 'react';
import '../styles/TicTacToe.css';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0, ties: 0 });

  // Winning combinations
  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6] // Diagonals
  ];

  // Check for winner
  const checkWinner = (squares) => {
    for (let line of winningLines) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  // Check if board is full
  const isBoardFull = (squares) => {
    return squares.every(square => square !== null);
  };

  // Handle square click
  const handleSquareClick = (index) => {
    if (board[index] || winner || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Reset game
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setGameOver(false);
  };

  // Reset scores
  const resetScores = () => {
    setScores({ X: 0, O: 0, ties: 0 });
    resetGame();
  };

  // Update scores and check game status
  useEffect(() => {
    const gameWinner = checkWinner(board);
    if (gameWinner) {
      setWinner(gameWinner);
      setGameOver(true);
      setScores(prev => ({
        ...prev,
        [gameWinner]: prev[gameWinner] + 1
      }));
    } else if (isBoardFull(board)) {
      setGameOver(true);
      setScores(prev => ({
        ...prev,
        ties: prev.ties + 1
      }));
    }
  }, [board]);

  // Square component
  const Square = ({ value, onClick, index, isWinning }) => (
    <button 
      className={`square ${value ? 'filled' : ''} ${isWinning ? 'winning' : ''}`}
      onClick={() => onClick(index)}
      disabled={value || gameOver}
    >
      {value}
    </button>
  );

  // Get winning squares for highlighting
  const getWinningSquares = () => {
    if (!winner) return [];
    
    for (let line of winningLines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return line;
      }
    }
    return [];
  };

  const winningSquares = getWinningSquares();

  // Game status
  const getGameStatus = () => {
    if (winner) {
      return `🎉 Player ${winner} Wins! 🎉`;
    } else if (gameOver) {
      return "🤝 It's a Tie! 🤝";
    } else {
      return `Next Player: ${isXNext ? 'X' : 'O'}`;
    }
  };

  return (
    <div className="tic-tac-toe">
      <div className="game-header">
        <h1>Tic-Tac-Toe</h1>
        <div className="scoreboard">
          <div className="score">
            <span className="player">Player X</span>
            <span className="points">{scores.X}</span>
          </div>
          <div className="score">
            <span className="player">Ties</span>
            <span className="points">{scores.ties}</span>
          </div>
          <div className="score">
            <span className="player">Player O</span>
            <span className="points">{scores.O}</span>
          </div>
        </div>
      </div>
      
      <div className="game-status">
        {getGameStatus()}
      </div>

      <div className="game-board">
        {board.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={handleSquareClick}
            index={index}
            isWinning={winningSquares.includes(index)}
          />
        ))}
      </div>

      <div className="game-controls">
        <button className="reset-button" onClick={resetGame}>
          New Game
        </button>
        <button className="reset-scores-button" onClick={resetScores}>
          Reset Scores
        </button>
      </div>

      <div className="game-info">
        <p>Players take turns placing X's and O's</p>
        <p>First to get 3 in a row wins!</p>
      </div>
    </div>
  );
};

export default TicTacToe;