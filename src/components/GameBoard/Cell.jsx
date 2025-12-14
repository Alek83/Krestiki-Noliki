/**
 * Cell Component - Individual game cell
 * Uses React.memo for performance optimization (Context7 best practice)
 */

import { memo } from 'react';
import styles from './Cell.module.css';

const Cell = memo(function Cell({ value, onClick, disabled }) {
  const handleClick = () => {
    if (!disabled && value === null) {
      onClick();
    }
  };
  
  return (
    <button 
      className={`${styles.cell} ${value ? styles.filled : ''}`}
      onClick={handleClick}
      disabled={disabled || value !== null}
      aria-label={`Cell ${value || 'empty'}`}
    >
      {value === 'X' && <span className={styles.playerMark}>✕</span>}
      {value === 'O' && <span className={styles.computerMark}>◯</span>}
    </button>
  );
});

export default Cell;
