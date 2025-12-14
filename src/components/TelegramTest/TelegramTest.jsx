/**
 * Telegram Test Component
 * Quick testing panel for Telegram integration
 * Remove this component before production deployment
 */

import { useState } from 'react';
import { sendTelegramMessage } from '../../utils/telegramNotifier.js';
import styles from './TelegramTest.module.css';

function TelegramTest() {
  const [logs, setLogs] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  
  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString('ru-RU');
    setLogs(prev => [...prev, { timestamp, message, type }]);
  };
  
  const clearLogs = () => setLogs([]);
  
  const testConfig = () => {
    clearLogs();
    addLog('🔍 Проверка конфигурации...', 'info');
    
    const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    
    addLog(`BOT_TOKEN: ${BOT_TOKEN ? '✅ OK' : '❌ Missing'}`, BOT_TOKEN ? 'success' : 'error');
    addLog(`CHAT_ID: ${CHAT_ID ? '✅ OK' : '❌ Missing'}`, CHAT_ID ? 'success' : 'error');
    
    if (BOT_TOKEN && CHAT_ID) {
      addLog('✅ Конфигурация готова к тестированию', 'success');
    } else {
      addLog('❌ Настройте .env и перезапустите dev server', 'error');
    }
  };
  
  const testBasic = async () => {
    clearLogs();
    addLog('📤 Отправка тестового сообщения...', 'info');
    const result = await sendTelegramMessage('🧪 Тест - бот работает!');
    
    if (result.success) {
      addLog('✅ Сообщение отправлено! Проверьте Telegram', 'success');
    } else {
      addLog(`❌ Ошибка: ${result.error}`, 'error');
    }
  };
  
  const testWin = async () => {
    clearLogs();
    addLog('🎉 Тест победы...', 'info');
    const result = await sendTelegramMessage('Победа! Промокод выдан: 12345');
    
    if (result.success) {
      addLog('✅ Уведомление о победе отправлено!', 'success');
    } else {
      addLog(`❌ Ошибка: ${result.error}`, 'error');
    }
  };
  
  const testLoss = async () => {
    clearLogs();
    addLog('💻 Тест проигрыша...', 'info');
    const result = await sendTelegramMessage('Проигрыш');
    
    if (result.success) {
      addLog('✅ Уведомление о проигрыше отправлено!', 'success');
    } else {
      addLog(`❌ Ошибка: ${result.error}`, 'error');
    }
  };
  
  if (!isVisible) {
    return (
      <button 
        className={styles.toggleButton}
        onClick={() => setIsVisible(true)}
        title="Открыть панель тестирования Telegram"
      >
        🧪 Test Telegram
      </button>
    );
  }
  
  return (
    <div className={styles.testPanel}>
      <div className={styles.header}>
        <h3>🤖 Telegram Bot Test</h3>
        <button 
          className={styles.closeButton}
          onClick={() => setIsVisible(false)}
        >
          ✕
        </button>
      </div>
      
      <div className={styles.controls}>
        <button onClick={testConfig}>🔍 Проверить</button>
        <button onClick={testBasic}>📤 Тест</button>
        <button onClick={testWin}>🎉 Победа</button>
        <button onClick={testLoss}>💻 Проигрыш</button>
        <button onClick={clearLogs}>🗑️ Очистить</button>
      </div>
      
      <div className={styles.logContainer}>
        {logs.length === 0 ? (
          <p className={styles.emptyState}>Нажмите кнопку для теста</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className={`${styles.logEntry} ${styles[log.type]}`}>
              <span className={styles.timestamp}>[{log.timestamp}]</span>
              <span className={styles.message}>{log.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TelegramTest;
