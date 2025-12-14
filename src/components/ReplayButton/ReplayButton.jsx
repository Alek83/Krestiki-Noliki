/**
 * ReplayButton Component - Reset game button
 */

import styles from './ReplayButton.module.css';

function ReplayButton({ onClick, gameStatus }) {
  if (gameStatus === 'playing') return null;
  
  return (
    <button 
      className={styles.replayButton}
      onClick={onClick}
    >
      🔄 Сыграть ещё раз
    </button>
  );
}

export default ReplayButton;
