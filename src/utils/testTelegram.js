/**
 * Telegram Integration Test Utility
 * Проверяет работу отправки сообщений в Telegram
 */

import { sendTelegramMessage } from './telegramNotifier.js';

/**
 * Test Telegram bot configuration
 * Sends a test message to verify bot is working
 */
export async function testTelegramBot() {
  console.log('🧪 Testing Telegram Bot Integration...');
  console.log('-----------------------------------');
  
  // Check if environment variables are configured
  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
  
  console.log('📋 Configuration Check:');
  console.log('  BOT_TOKEN:', BOT_TOKEN ? '✅ Configured' : '❌ Missing');
  console.log('  CHAT_ID:', CHAT_ID ? '✅ Configured' : '❌ Missing');
  console.log('-----------------------------------');
  
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('❌ Telegram bot not configured!');
    console.log('💡 Please update your .env file:');
    console.log('   VITE_TELEGRAM_BOT_TOKEN=your_token');
    console.log('   VITE_TELEGRAM_CHAT_ID=your_chat_id');
    console.log('   Then restart the dev server (npm run dev)');
    return { success: false, error: 'Configuration missing' };
  }
  
  // Send test message
  console.log('📤 Sending test message...');
  const result = await sendTelegramMessage('🧪 Тест подключения бота - всё работает!');
  
  console.log('-----------------------------------');
  if (result.success) {
    console.log('✅ SUCCESS! Bot is working!');
    console.log('📱 Check your Telegram chat for the message');
    console.log('-----------------------------------');
    return { success: true, message: 'Bot test successful' };
  } else {
    console.error('❌ FAILED! Bot is not working');
    console.error('Error:', result.error);
    console.log('-----------------------------------');
    console.log('💡 Troubleshooting:');
    console.log('1. Check bot token is correct');
    console.log('2. Check chat ID is correct');
    console.log('3. Make sure bot is admin in the chat/channel');
    console.log('4. Check network connection');
    console.log('-----------------------------------');
    return { success: false, error: result.error };
  }
}

/**
 * Test win scenario
 * Sends a win notification with promo code
 */
export async function testWinNotification() {
  console.log('🎉 Testing WIN notification...');
  const testPromoCode = '12345';
  const result = await sendTelegramMessage(`Победа! Промокод выдан: ${testPromoCode}`);
  
  if (result.success) {
    console.log('✅ Win notification sent successfully!');
  } else {
    console.error('❌ Win notification failed:', result.error);
  }
  
  return result;
}

/**
 * Test loss scenario
 * Sends a loss notification
 */
export async function testLossNotification() {
  console.log('💻 Testing LOSS notification...');
  const result = await sendTelegramMessage('Проигрыш');
  
  if (result.success) {
    console.log('✅ Loss notification sent successfully!');
  } else {
    console.error('❌ Loss notification failed:', result.error);
  }
  
  return result;
}

/**
 * Run all tests
 */
export async function runAllTests() {
  console.log('🚀 Running all Telegram tests...');
  console.log('===================================');
  
  // Test 1: Basic connectivity
  await testTelegramBot();
  
  // Wait a bit between tests
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Test 2: Win notification
  await testWinNotification();
  
  // Wait a bit
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Test 3: Loss notification
  await testLossNotification();
  
  console.log('===================================');
  console.log('🏁 All tests complete! Check Telegram chat.');
}
