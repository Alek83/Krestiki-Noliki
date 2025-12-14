/**
 * GameBoard Component - Main game grid (3x3)
 */

import Cell from './Cell.jsx';
import styles from './GameBoard.module.css';

function GameBoard({ board, onCellClick, gameStatus, isComputerThinking }) {
  const isDisabled = gameStatus !== 'playing' || isComputerThinking;
  
  return (
    <div className={styles.gameBoard}>
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          disabled={isDisabled}
        />
      ))}
    </div>
  );
}

export default GameBoard;
