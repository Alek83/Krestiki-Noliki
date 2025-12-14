/**
 * Telegram Notifier - Enhanced version with validation and error handling
 * Sends messages to Telegram Bot API
 */

/**
 * Отправляет сообщение в Telegram через Bot API
 * @param {string} message - Текст сообщения
 * @returns {Promise<{success: boolean, data?: any, error?: string}>}
 */
export async function sendTelegramMessage(message) {
  // Используем префикс KRESTIK_ для этого проекта
  // Это позволяет избежать конфликтов с другими ботами на сервере
  const BOT_TOKEN = import.meta.env.KRESTIK_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.KRESTIK_TELEGRAM_CHAT_ID;
  
  // Валидация конфигурации
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('❌ Telegram configuration missing');
    console.error('KRESTIK_TELEGRAM_BOT_TOKEN:', BOT_TOKEN ? 'configured' : 'missing');
    console.error('KRESTIK_TELEGRAM_CHAT_ID:', CHAT_ID ? 'configured' : 'missing');
    return { 
      success: false, 
      error: 'KRESTIK_TELEGRAM_BOT_TOKEN or KRESTIK_TELEGRAM_CHAT_ID not configured' 
    };
  }
  
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  
  try {
    console.log('📤 Sending Telegram message:', message);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML' // Поддержка HTML форматирования
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ Telegram API error:', data);
      return { 
        success: false, 
        error: data.description || 'Unknown API error' 
      };
    }
    
    console.log('✅ Telegram message sent successfully');
    return { success: true, data };
    
  } catch (error) {
    console.error('❌ Network error:', error);
    return { 
      success: false, 
      error: error.message || 'Network request failed' 
    };
  }
}
