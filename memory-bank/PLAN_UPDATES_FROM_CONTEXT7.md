# План - Обновления на основе Context7 Documentation

**Дата проверки:** December 14, 2025
**Источники:** React (react.dev), Vite (vitejs/vite), Telegram Bot API (core.telegram.org)

---

## ✅ Подтверждённые решения

### 1. React Hooks - Корректное использование

**Наш подход подтверждён официальной документацией:**

✅ **useState на верхнем уровне компонента**
```javascript
// ✅ ПРАВИЛЬНО - как в нашем плане
const [board, setBoard] = useState(Array(9).fill(null));
const [currentPlayer, setCurrentPlayer] = useState('X');
const [gameStatus, setGameStatus] = useState('playing');
```

✅ **useEffect с правильными зависимостями**
```javascript
// Для хода компьютера с задержкой
useEffect(() => {
  if (currentPlayer === 'O' && gameStatus === 'playing') {
    const timer = setTimeout(() => makeComputerMove(), 500);
    return () => clearTimeout(timer); // cleanup
  }
}, [currentPlayer, gameStatus]);
```

---

### 2. Vite Environment Variables - Полностью совместимо

**Наш подход соответствует официальной документации:**

✅ **Использование префикса VITE_**
```env
# .env файл - как в нашем плане
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_here
VITE_TELEGRAM_CHAT_ID=your_chat_id_here
```

✅ **Доступ через import.meta.env**
```javascript
// Использование в коде - как запланировано
const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
```

---

### 3. Telegram Bot API - Правильная интеграция

**Метод sendMessage соответствует документации:**

✅ **POST запрос к /sendMessage**
```javascript
const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    chat_id: CHAT_ID,
    text: message
  })
});
```

---

## 🔄 Рекомендуемые улучшения

### 1. React Performance Optimization

**Добавить в Phase 6 (Game Flow Implementation):**

#### useCallback для обработчиков событий

```javascript
// В App.jsx - оптимизация производительности
import { useState, useCallback } from 'react';

const handleCellClick = useCallback((index) => {
  if (gameStatus !== 'playing') return;
  if (board[index] !== null) return;
  if (currentPlayer !== 'X') return;
  
  const newBoard = [...board];
  newBoard[index] = 'X';
  setBoard(newBoard);
  
  // ... остальная логика
}, [board, gameStatus, currentPlayer]); // зависимости
```

**Причина:** Предотвращает ненужные ре-рендеры Cell компонентов

#### React.memo для Cell компонента

```javascript
// В Cell.jsx
import { memo } from 'react';

const Cell = memo(function Cell({ value, onClick, disabled }) {
  return (
    <button 
      className={styles.cell} 
      onClick={onClick}
      disabled={disabled}
    >
      {value}
    </button>
  );
});

export default Cell;
```

**Причина:** Cell не будет ре-рендериться, если его пропсы не изменились

---

### 2. TypeScript Type Definitions для Environment Variables

**Добавить новый файл:**

#### `src/vite-env.d.ts`
```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_BOT_TOKEN: string
  readonly VITE_TELEGRAM_CHAT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

**Преимущества:**
- IntelliSense при использовании `import.meta.env.VITE_*`
- Типобезопасность для environment variables
- Автокомплит в редакторе

**Когда добавить:** Phase 1 (Project Setup)

---

### 3. Улучшенная обработка Telegram API

**Обновить `src/utils/telegramNotifier.js`:**

```javascript
async function sendTelegramMessage(message) {
  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
  
  // Валидация переменных окружения
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('❌ Telegram configuration missing');
    return { success: false, error: 'Missing configuration' };
  }
  
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
        parse_mode: 'HTML' // опционально: форматирование
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      console.error('❌ Telegram API error:', data);
      return { success: false, error: data.description };
    }
    
    console.log('✅ Telegram message sent successfully');
    return { success: true, data };
    
  } catch (error) {
    console.error('❌ Network error:', error);
    return { success: false, error: error.message };
  }
}

export { sendTelegramMessage };
```

**Улучшения:**
1. Валидация переменных окружения
2. Возврат объекта с результатом (success/error)
3. Логирование для отладки
4. Поддержка parse_mode для форматирования
5. Обработка ошибок сети и API

---

### 4. Получение Chat ID - Практическое руководство

**Добавить в README.md секцию:**

#### Как получить Chat ID

**Вариант 1: Для публичного канала/группы**

1. Добавьте бота в канал/группу как администратора
2. Отправьте любое сообщение в канал/группу
3. Откройте в браузере:
   ```
   https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
   ```
4. Найдите в JSON поле `"chat":{"id":...}`
5. Скопируйте значение `id` (может быть отрицательным числом)

**Вариант 2: Использование специального бота**

1. Найдите в Telegram бот `@userinfobot`
2. Перешлите любое сообщение из вашего канала/группы этому боту
3. Бот покажет Chat ID

**Вариант 3: Программный способ (для разработки)**

```javascript
// Временный код для получения chat_id
async function getChatId() {
  const BOT_TOKEN = 'your_bot_token';
  const response = await fetch(
    `https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`
  );
  const data = await response.json();
  console.log('Recent updates:', data);
  // Ищите chat.id в выводе
}
```

---

### 5. Custom Hook для игровой логики

**Опциональное улучшение для Phase 2:**

#### `src/hooks/useGameState.js`
```javascript
import { useState, useCallback } from 'react';
import { checkWinner, checkDraw } from '../utils/gameLogic';
import { getComputerMove } from '../utils/computerAI';
import { generatePromoCode } from '../utils/promoCodeGenerator';
import { sendTelegramMessage } from '../utils/telegramNotifier';

export function useGameState() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameStatus, setGameStatus] = useState('playing');
  const [promoCode, setPromoCode] = useState(null);
  
  const handlePlayerMove = useCallback((index) => {
    if (gameStatus !== 'playing') return;
    if (board[index] !== null) return;
    if (currentPlayer !== 'X') return;
    
    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    
    // Check player win
    if (checkWinner(newBoard, 'X')) {
      const code = generatePromoCode();
      setPromoCode(code);
      setGameStatus('won');
      sendTelegramMessage(`Победа! Промокод выдан: ${code}`);
      return;
    }
    
    // Check draw
    if (checkDraw(newBoard)) {
      setGameStatus('draw');
      return;
    }
    
    // Computer's turn
    setCurrentPlayer('O');
    setTimeout(() => {
      const computerIndex = getComputerMove(newBoard);
      const boardAfterComputer = [...newBoard];
      boardAfterComputer[computerIndex] = 'O';
      setBoard(boardAfterComputer);
      
      // Check computer win
      if (checkWinner(boardAfterComputer, 'O')) {
        setGameStatus('lost');
        sendTelegramMessage('Проигрыш');
        return;
      }
      
      // Check draw
      if (checkDraw(boardAfterComputer)) {
        setGameStatus('draw');
        return;
      }
      
      setCurrentPlayer('X');
    }, 500);
  }, [board, currentPlayer, gameStatus]);
  
  const resetGame = useCallback(() => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameStatus('playing');
    setPromoCode(null);
  }, []);
  
  return {
    board,
    currentPlayer,
    gameStatus,
    promoCode,
    handlePlayerMove,
    resetGame
  };
}
```

**Использование в App.jsx:**
```javascript
import { useGameState } from './hooks/useGameState';

function App() {
  const { 
    board, 
    gameStatus, 
    promoCode, 
    handlePlayerMove, 
    resetGame 
  } = useGameState();
  
  return (
    <div className="app">
      <GameBoard board={board} onCellClick={handlePlayerMove} />
      <StatusDisplay gameStatus={gameStatus} />
      {promoCode && <PromoCodeDisplay code={promoCode} />}
      {gameStatus !== 'playing' && <ReplayButton onClick={resetGame} />}
    </div>
  );
}
```

**Преимущества:**
- Инкапсуляция логики игры
- Легче тестировать
- Меньше кода в App.jsx
- Соответствует React best practices из документации

---

### 6. Vite Configuration для оптимизации

**Добавить `vite.config.js` (Phase 1):**

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  
  // Environment variable prefix (по умолчанию VITE_)
  envPrefix: 'VITE_',
  
  // Build optimization
  build: {
    target: 'esnext',
    minify: 'esbuild',
    sourcemap: false, // true для отладки продакшена
    
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom']
        }
      }
    }
  },
  
  // Dev server configuration
  server: {
    port: 3000,
    open: true, // автоматически открывать браузер
    strictPort: true
  },
  
  // Preview server (для тестирования build)
  preview: {
    port: 3000,
    open: true
  }
});
```

---

## 📝 Обновлённые секции плана

### Phase 1 - Дополнения

**После инициализации проекта добавить:**

```bash
# Установить React типы (если используется TypeScript)
npm install -D @types/react @types/react-dom

# Или для JavaScript - создать vite-env.d.ts для IntelliSense
```

**Создать файлы:**
- `vite.config.js` (см. выше)
- `src/vite-env.d.ts` (для IntelliSense env переменных)

---

### Phase 2 - Рекомендации

**Рассмотреть создание Custom Hook:**
- `src/hooks/useGameState.js` (опционально, но рекомендуется)

**Преимущества:**
- Чище код в App.jsx
- Легче тестировать логику
- Соответствует React best practices

---

### Phase 3 - Performance оптимизация

**Добавить в Cell.jsx:**
```javascript
import { memo } from 'react';

const Cell = memo(function Cell({ value, onClick, disabled }) {
  // ... component code
});
```

**Использовать useCallback в App.jsx:**
```javascript
const handleCellClick = useCallback((index) => {
  // ... handler logic
}, [board, gameStatus, currentPlayer]);
```

---

### Phase 4 - Улучшенная Telegram интеграция

**Обновить telegramNotifier.js:**
- Добавить валидацию конфигурации
- Возвращать объект результата { success, data/error }
- Логирование для отладки
- Обработка различных типов ошибок

---

## ⚠️ Важные замечания

### 1. Environment Variables - Безопасность

**Текущий подход (client-side):**
```javascript
// ❌ ВНИМАНИЕ: Токен виден в браузере!
const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
```

**Для продакшена рекомендуется:**

Использовать Serverless Functions (Vercel/Netlify):

```javascript
// netlify/functions/telegram-notify.js
exports.handler = async (event) => {
  const { message } = JSON.parse(event.body);
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN; // server-side
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
  
  const response = await fetch(
    `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message })
    }
  );
  
  return {
    statusCode: 200,
    body: JSON.stringify({ success: true })
  };
};
```

**В клиенте:**
```javascript
// src/utils/telegramNotifier.js (production)
async function sendTelegramMessage(message) {
  const response = await fetch('/.netlify/functions/telegram-notify', {
    method: 'POST',
    body: JSON.stringify({ message })
  });
  return response.json();
}
```

**План миграции:**
1. MVP: Client-side (текущий план) - для быстрого старта
2. Production: Serverless function - для безопасности

---

### 2. Получение Chat ID - Практические рекомендации

**Добавить в README инструкцию:**

1. Создать публичный канал в Telegram
2. Добавить бота как администратора
3. Отправить тестовое сообщение
4. Получить chat_id через `getUpdates` API
5. Использовать отрицательное значение для группы/канала

---

## 📊 Сравнение: Текущий план vs Context7 рекомендации

| Аспект | Текущий план | Рекомендации Context7 | Статус |
|--------|--------------|----------------------|--------|
| useState usage | ✅ Корректно | ✅ Соответствует | Без изменений |
| useEffect cleanup | ✅ Корректно | ✅ Соответствует | Без изменений |
| Env variables | ✅ VITE_ prefix | ✅ Правильно | Без изменений |
| Telegram API | ✅ sendMessage | ✅ Корректно | Без изменений |
| Performance | ⚠️ Базовое | ⚠️ Можно улучшить | Добавить memo/useCallback |
| TypeScript types | ❌ Не включено | ✅ Рекомендуется | Добавить vite-env.d.ts |
| Custom hooks | ❌ Не включено | ✅ Рекомендуется | Опционально: useGameState |
| Error handling | ⚠️ Базовое | ✅ Детальное | Улучшить telegramNotifier |
| Security | ⚠️ Client-side | ⚠️ Serverless для prod | План миграции добавлен |

---

## ✅ Итоговые рекомендации

### Обязательные изменения (Must Have)
1. ✅ **Добавить `vite-env.d.ts`** - IntelliSense для env переменных
2. ✅ **Улучшить `telegramNotifier.js`** - Валидация и обработка ошибок
3. ✅ **Добавить инструкцию получения Chat ID** - В README

### Рекомендуемые изменения (Should Have)
4. ✅ **React.memo для Cell** - Оптимизация производительности
5. ✅ **useCallback для handleCellClick** - Предотвращение ре-рендеров
6. ✅ **Vite config оптимизация** - Build и dev server настройки

### Опциональные изменения (Nice to Have)
7. ⭐ **Custom Hook useGameState** - Улучшение архитектуры
8. ⭐ **Serverless functions для Telegram** - Для production безопасности

---

## 🎯 Обновлённый план действий

### Изменения в существующих фазах:

**Phase 1 (Foundation):**
- [x] Инициализация React + Vite (без изменений)
- [+] Создать `vite.config.js` с оптимизациями
- [+] Создать `src/vite-env.d.ts` для типов env переменных
- [x] Настроить .env (без изменений)

**Phase 2 (Game Logic):**
- [x] Основная логика (без изменений)
- [+] Опционально: Создать `src/hooks/useGameState.js`

**Phase 3 (UI Components):**
- [x] Все компоненты (без изменений)
- [+] Добавить `React.memo` в Cell.jsx
- [+] Использовать `useCallback` для handleCellClick в App.jsx

**Phase 4 (Integration):**
- [~] Telegram notifier - улучшенная версия
- [+] Добавить валидацию конфигурации
- [+] Возвращать объект результата

**Phase 5 (Polish):**
- [x] Всё как было
- [+] Добавить инструкцию получения Chat ID в README
- [+] Документировать migration path для serverless

---

## 📚 Дополнительные ресурсы

**React:**
- Custom Hooks: https://react.dev/learn/reusing-logic-with-custom-hooks
- Performance: https://react.dev/reference/react/memo
- useCallback: https://react.dev/reference/react/useCallback

**Vite:**
- Env Variables: https://vitejs.dev/guide/env-and-mode.html
- Config Reference: https://vitejs.dev/config/

**Telegram Bot API:**
- sendMessage: https://core.telegram.org/bots/api#sendmessage
- Getting Updates: https://core.telegram.org/bots/api#getupdates

---

**Заключение:** Текущий план уже хорош и соответствует best practices. Предложенные улучшения добавят профессиональную полировку и оптимизацию, но не являются критичными для MVP.
