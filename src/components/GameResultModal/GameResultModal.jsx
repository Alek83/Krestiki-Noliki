/**
 * GameResultModal Component - Unified modal for game results
 * Shows win/loss/draw states with promo code and replay button
 */

import { useState, useEffect } from 'react';
import styles from './GameResultModal.module.css';

function GameResultModal({ gameStatus, promoCode, onReplay }) {
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Show modal only when game ends
  const shouldShow = gameStatus !== 'playing';
  
  useEffect(() => {
    if (shouldShow) {
      // Slight delay for smooth appearance
      setTimeout(() => setIsVisible(true), 100);
    } else {
      setIsVisible(false);
    }
  }, [shouldShow]);
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  
  const handleReplay = () => {
    setIsVisible(false);
    setTimeout(() => onReplay(), 300); // Wait for fade out
  };
  
  if (!shouldShow) return null;
  
  // Content based on game result
  const getContent = () => {
    switch (gameStatus) {
      case 'won':
        return {
          emoji: '🎉',
          title: 'Поздравляем!',
          subtitle: 'Вы победили!',
          gradient: 'gradient-success'
        };
      case 'lost':
        return {
          emoji: '💻',
          title: 'Компьютер выиграл',
          subtitle: 'Попробуйте ещё раз!',
          gradient: 'gradient-neutral'
        };
      case 'draw':
        return {
          emoji: '🤝',
          title: 'Ничья!',
          subtitle: 'Сыграем ещё раз?',
          gradient: 'gradient-draw'
        };
      default:
        return null;
    }
  };
  
  const content = getContent();
  if (!content) return null;
  
  return (
    <div className={`${styles.overlay} ${isVisible ? styles.visible : ''}`}>
      <div className={`${styles.modal} ${styles[content.gradient]}`}>
        <div className={styles.header}>
          <div className={styles.emoji}>{content.emoji}</div>
          <h2 className={styles.title}>{content.title}</h2>
          <p className={styles.subtitle}>{content.subtitle}</p>
        </div>
        
        {promoCode && gameStatus === 'won' && (
          <div className={styles.promoSection}>
            <p className={styles.promoLabel}>🎁 Ваш промокод:</p>
            <div className={styles.promoCodeBox}>
              <span className={styles.promoCode}>{promoCode}</span>
            </div>
            <button 
              className={styles.copyButton}
              onClick={handleCopy}
            >
              {copied ? '✓ Скопировано!' : '📋 Скопировать'}
            </button>
          </div>
        )}
        
        <button 
          className={styles.replayButton}
          onClick={handleReplay}
        >
          🔄 Сыграть ещё раз
        </button>
      </div>
    </div>
  );
}

export default GameResultModal;
