/**
 * StatusDisplay Component - Shows current game status
 */

import styles from './StatusDisplay.module.css';

function StatusDisplay({ gameStatus, currentPlayer, isComputerThinking }) {
  // Only show status during active gameplay
  if (gameStatus !== 'playing') {
    return null;
  }
  
  const getMessage = () => {
    if (isComputerThinking) {
      return '🤔 Компьютер думает...';
    }
    return currentPlayer === 'X' ? '✨ Ваш ход!' : '🤖 Ход компьютера...';
  };
  
  return (
    <div className={styles.statusDisplay}>
      <p className={styles.message}>{getMessage()}</p>
    </div>
  );
}

export default StatusDisplay;
