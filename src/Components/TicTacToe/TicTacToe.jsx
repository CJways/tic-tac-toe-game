import './TicTacToeStyles.css'
import circleIcon from '../Assets/circle.png'
import crossIcon from '../Assets/cross.png'
import {useState } from 'react';

function TicTacToe() {
    const [board, setBoard] = useState(Array(9).fill(''));
    const[xTurn, setXturn] = useState(true);
    const[winner, setWinner] = useState('');

    const handleClick = (index) => {
        if (board[index] || winner) return;

        const newBoard = [...board];
        newBoard[index] = xTurn ? 'x' : 'o';
        setBoard(newBoard);
        setXturn(!xTurn);
        checkWin(newBoard);
    };

    const checkWin = (board) => {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        for (let line of lines){
            const [a, b, c] = line;
            if (board[a] && board[a] === board[b] && board[a] === board[c]){
                setWinner(board[a]);
                return;
            }
        }
    };

    const resetGame = () => {
        setBoard(Array(9).fill(''));
        setXturn(true);
        setWinner('');
    };

  return (
    <div className="container">
      <h1 className="title">
        {winner
          ? `Congratulations! `
          : 'Tic Tac Toe Game in '}
        <span>{winner ? <img src={winner === 'x' ? crossIcon : circleIcon} alt={winner} /> : 'React'}</span>
      </h1>

      <div className="board">
        {board.map((value, index) => (
          <div key={index} className="boxes" onClick={() => handleClick(index)}>
            {value && <img src={value === 'x' ? crossIcon : circleIcon} alt={value} />}
          </div>
        ))}
      </div>

      <button className="reset" onClick={resetGame}>Reset</button>
    </div>
  );
}

export default TicTacToe;
  