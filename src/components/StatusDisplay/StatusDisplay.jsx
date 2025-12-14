/**
 * StatusDisplay Component - Shows current game status
 */

import styles from './StatusDisplay.module.css';

function StatusDisplay({ gameStatus, currentPlayer, isComputerThinking }) {
  const getMessage = () => {
    if (isComputerThinking) {
      return '🤔 Компьютер думает...';
    }
    
    switch (gameStatus) {
      case 'playing':
        return currentPlayer === 'X' ? '✨ Ваш ход!' : '🤖 Ход компьютера...';
      case 'won':
        return '🎉 Поздравляем! Вы победили!';
      case 'lost':
        return '💻 Компьютер выиграл. Попробуйте ещё раз!';
      case 'draw':
        return '🤝 Ничья! Сыграем ещё?';
      default:
        return '';
    }
  };
  
  const getStatusClass = () => {
    switch (gameStatus) {
      case 'won':
        return styles.won;
      case 'lost':
        return styles.lost;
      case 'draw':
        return styles.draw;
      default:
        return '';
    }
  };
  
  return (
    <div className={`${styles.statusDisplay} ${getStatusClass()}`}>
      <p className={styles.message}>{getMessage()}</p>
    </div>
  );
}

export default StatusDisplay;
