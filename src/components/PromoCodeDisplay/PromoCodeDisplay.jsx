/**
 * PromoCodeDisplay Component - Shows promo code on win
 */

import { useState } from 'react';
import styles from './PromoCodeDisplay.module.css';

function PromoCodeDisplay({ promoCode }) {
  const [copied, setCopied] = useState(false);
  
  if (!promoCode) return null;
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };
  
  return (
    <div className={styles.promoCodeDisplay}>
      <div className={styles.content}>
        <p className={styles.title}>🎁 Ваш промокод:</p>
        <div className={styles.codeContainer}>
          <span className={styles.code}>{promoCode}</span>
        </div>
        <button 
          className={styles.copyButton}
          onClick={handleCopy}
        >
          {copied ? '✓ Скопировано!' : '📋 Скопировать'}
        </button>
      </div>
    </div>
  );
}

export default PromoCodeDisplay;
