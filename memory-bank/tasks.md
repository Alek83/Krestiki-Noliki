# Active Tasks

## Current Task: Configure Multiple Telegram Bots (Dev + Production)

**Task ID:** TASK-002
**Complexity Level:** Level 1 (Quick Configuration)
**Status:** ✅ COMPLETED
**Started:** December 14, 2025
**Completed:** December 14, 2025
**Previous Task:** TASK-001 (Completed - Game Implementation)
**Solution Implemented:** Кастомные префиксы переменных (`KRESTIK_`)

### Implementation Checklist

- [x] Update `vite.config.js` with custom prefix `KRESTIK_`
- [x] Update `.env.example` with new variables
- [x] Update `src/utils/telegramNotifier.js` to use `KRESTIK_*`
- [x] Update `src/vite-env.d.ts` with TypeScript types
- [x] Update `README.md` with new instructions
- [ ] Test configuration (requires user to create .env file)

### Files Modified

1. **vite.config.js** - Added `KRESTIK_` to envPrefix array
2. **src/utils/telegramNotifier.js** - Changed from `VITE_*` to `KRESTIK_*`
3. **src/vite-env.d.ts** - Added TypeScript types for both prefixes
4. **.env.example** - Updated with `KRESTIK_*` variables and documentation
5. **README.md** - Updated 5 sections with new configuration

---

## Previous Task: Initialize Tic-Tac-Toe Game Project

**Task ID:** TASK-001
**Complexity Level:** Level 3 (Intermediate Feature)
**Status:** ✅ Completed
**Started:** December 14, 2025

### Task Description

Create a complete Tic-Tac-Toe game with:
- Player vs Computer gameplay
- UI/UX designed for women aged 25-40
- Win condition: Display 5-digit promo code + Telegram notification
- Lose condition: Telegram notification + replay option
- Telegram bot integration

### Complexity Analysis

**Level 3 Classification Rationale:**
- ✅ Multiple system integration (Frontend + Telegram Bot)
- ✅ Specific UX requirements requiring design decisions
- ✅ Game AI implementation needed
- ✅ Multiple components and files
- ✅ Requires architectural planning
- ❌ Not a simple bug fix or minor change (Level 1-2)
- ❌ Not a major architectural overhaul (Level 4)

### Required Components

1. **Game Engine**
   - Game state management
   - Win/lose/draw detection
   - Computer AI logic

2. **User Interface**
   - Game board (3x3 grid)
   - Player/Computer move indicators
   - Win/lose screens
   - Promo code display
   - Replay button

3. **Telegram Integration**
   - Bot API connection
   - Message sending functionality
   - Notification triggers

4. **Utilities**
   - Promo code generator (5-digit random)
   - Configuration management

### Next Steps

1. **Creative Phase** - Design UI/UX and architecture
2. **Planning Phase** - Break down into detailed implementation tasks
3. **Implementation Phase** - Build components
4. **Testing Phase** - Validate functionality
5. **Archive Phase** - Document completion

### Technology Stack ✅ DECIDED

**Frontend Framework:** React with Vite
- Component-based architecture for maintainability
- React Hooks for state management
- Fast dev server with Vite
- No heavy build configuration needed

**Styling:** CSS Modules + Modern CSS
- Scoped styles per component
- Responsive design with CSS Grid/Flexbox
- CSS variables for theming
- Animations with CSS transitions

**Telegram Integration:** Direct Fetch API
- No backend needed for MVP
- Environment variables for bot token
- Serverless function for production (Vercel/Netlify)

**Development:**
- Local: `npm run dev` (Vite dev server)
- Production: Vercel/Netlify with serverless functions

**Game AI:** Smart Random Algorithm
- Check for winning move (take it)
- Block player's winning move
- Otherwise choose random available cell
- Balanced difficulty - winnable but challenging

**Promo Codes:** Crypto.getRandomValues()
- 5-digit random generation (10000-99999)
- No persistence required
- No uniqueness validation needed

---

## 📋 DETAILED IMPLEMENTATION PLAN

### Phase 1: Project Setup & Structure 🔧

**Duration:** 30-45 minutes (обновлено с учётом Context7 рекомендаций)

#### 1.1 Initialize React + Vite Project
```bash
npm create vite@latest . -- --template react
npm install
```

**Files Created:**
- `package.json` - Dependencies configuration
- `vite.config.js` - Build configuration (будет настроен далее)
- `index.html` - HTML entry point
- `src/main.jsx` - React entry point
- `src/App.jsx` - Root component

#### 1.1.1 🆕 Configure Vite (Context7 рекомендация)

Создать/обновить `vite.config.js`:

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

**Преимущества:**
- Оптимизированная сборка
- Разделение vendor кода
- Удобная конфигурация dev server

#### 1.1.2 🆕 TypeScript типы для Environment Variables

Создать `src/vite-env.d.ts`:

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
- Автокомплит в редакторе
- Предотвращение опечаток

**Примечание:** Работает даже в JavaScript проектах!

#### 1.2 Project Structure
```
src/
├── components/
│   ├── GameBoard/
│   │   ├── GameBoard.jsx
│   │   ├── GameBoard.module.css
│   │   ├── Cell.jsx
│   │   └── Cell.module.css
│   ├── StatusDisplay/
│   │   ├── StatusDisplay.jsx
│   │   └── StatusDisplay.module.css
│   ├── PromoCodeDisplay/
│   │   ├── PromoCodeDisplay.jsx
│   │   └── PromoCodeDisplay.module.css
│   └── ReplayButton/
│       ├── ReplayButton.jsx
│       └── ReplayButton.module.css
├── hooks/                      # 🆕 Custom React hooks
│   └── useGameState.js        # 🆕 Game state management hook (optional)
├── utils/
│   ├── gameLogic.js          # Win detection, game rules
│   ├── computerAI.js          # AI move generation
│   ├── promoCodeGenerator.js  # Random code generation
│   └── telegramNotifier.js    # Telegram API integration (улучшенный)
├── styles/
│   ├── global.css             # Global styles, CSS variables
│   └── theme.css              # Color scheme for target audience
├── App.jsx                    # Main app component
├── main.jsx                   # Entry point
└── vite-env.d.ts             # 🆕 TypeScript типы для env переменных
```

#### 1.3 Configuration Files
- `vite.config.js` - 🆕 Vite configuration with optimizations
- `.env` - Environment variables (VITE_TELEGRAM_BOT_TOKEN, VITE_TELEGRAM_CHAT_ID)
- `.env.example` - Template for environment variables
- `.gitignore` - Add .env, node_modules, dist
- `README.md` - Setup and usage instructions

---

### Phase 2: Core Game Logic 🎮

**Duration:** 1-2 hours

#### 2.1 Game State Management (`src/App.jsx`)

**Базовый подход (для начала):**
```javascript
import { useState } from 'react';

const [board, setBoard] = useState(Array(9).fill(null))
const [currentPlayer, setCurrentPlayer] = useState('X')  // X = Player, O = Computer
const [gameStatus, setGameStatus] = useState('playing')  // playing, won, lost, draw
const [promoCode, setPromoCode] = useState(null)
```

**🆕 Альтернатива: Custom Hook (Context7 рекомендация)**

Создать `src/hooks/useGameState.js` для инкапсуляции логики:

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
      
      if (checkWinner(boardAfterComputer, 'O')) {
        setGameStatus('lost');
        sendTelegramMessage('Проигрыш');
        return;
      }
      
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
  const { board, gameStatus, promoCode, handlePlayerMove, resetGame } = useGameState();
  
  return (
    <div className="app">
      <GameBoard board={board} onCellClick={handlePlayerMove} />
      {/* ... остальные компоненты */}
    </div>
  );
}
```

**Преимущества Custom Hook:**
- ✅ Чище код в App.jsx
- ✅ Инкапсуляция логики
- ✅ Легче тестировать
- ✅ Соответствует React best practices

**Решение:** Можно использовать любой подход. Custom Hook - для более профессионального кода.

#### 2.2 Game Logic Utilities (`src/utils/gameLogic.js`)
**Functions to implement:**
- `checkWinner(board, player)` - Check if player won
  - Returns: boolean
  - Checks all 8 winning combinations
  
- `checkDraw(board)` - Check if board is full
  - Returns: boolean
  
- `getAvailableMoves(board)` - Get empty cell indices
  - Returns: array of indices

**Winning Combinations:**
```javascript
const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],  // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8],  // Columns
  [0, 4, 8], [2, 4, 6]              // Diagonals
];
```

#### 2.3 Computer AI (`src/utils/computerAI.js`)
**Smart Random Algorithm:**
```javascript
function getComputerMove(board) {
  // 1. Check if computer can win → take winning move
  // 2. Check if player can win → block that move
  // 3. If center (index 4) is empty → take it
  // 4. Otherwise → random available cell
}
```

**Helper functions:**
- `findWinningMove(board, player)` - Find move that wins
- `findBlockingMove(board)` - Find move that blocks player

---

### Phase 3: UI Components - Target Audience Design 🎨

**Duration:** 2-3 hours

#### Design Principles for Women 25-40:
- **Colors:** Soft pastels, warm tones (rose, lavender, mint)
- **Typography:** Clean, modern sans-serif (Inter, Poppins)
- **Spacing:** Generous padding, not cramped
- **Interactions:** Smooth transitions, hover effects
- **Feedback:** Clear visual states (hover, active, disabled)

#### 3.1 GameBoard Component
**Features:**
- 3x3 grid layout (CSS Grid)
- Large, touchable cells (min 80px × 80px mobile)
- Hover effects on available cells
- Smooth transitions for marks appearing
- Winning line animation (optional)

**Props:**
- `board` - Array of 9 cells
- `onCellClick` - Handler for cell clicks
- `gameStatus` - Disable clicks when game over

#### 3.2 Cell Component
**Features:**
- Display X or O (or empty)
- Custom styled marks (not default text)
- Pulse animation when filled
- Disabled state when occupied or game over

**States:**
- Empty → Available (hover effect)
- Filled → Display mark with animation
- Disabled → No interaction

**🆕 Performance Optimization (Context7 рекомендация):**

Использовать `React.memo` для предотвращения ненужных ре-рендеров:

```javascript
import { memo } from 'react';
import styles from './Cell.module.css';

const Cell = memo(function Cell({ value, onClick, disabled }) {
  return (
    <button 
      className={styles.cell} 
      onClick={onClick}
      disabled={disabled || value !== null}
    >
      {value === 'X' && <span className={styles.playerMark}>✕</span>}
      {value === 'O' && <span className={styles.computerMark}>◯</span>}
    </button>
  );
});

export default Cell;
```

**Почему это важно:**
- Cell компоненты (9 штук) могут ре-рендериться при каждом изменении состояния
- `React.memo` предотвращает ре-рендер, если пропсы не изменились
- Заметное улучшение производительности на слабых устройствах

#### 3.3 StatusDisplay Component
**Features:**
- Current turn indicator ("Ваш ход" / "Ход компьютера")
- Game outcome message
- Animated transitions between states

**Messages:**
- Playing: "Ваш ход" / "Думаю..." (during computer turn)
- Won: "Поздравляем! Вы победили! 🎉"
- Lost: "Компьютер выиграл. Попробуйте ещё раз!"
- Draw: "Ничья! Сыграем ещё?"

#### 3.4 PromoCodeDisplay Component
**Features:**
- Large, prominent display (appears on win only)
- Copy-to-clipboard functionality
- Animated entrance (scale + fade in)
- Decorative elements (confetti particles optional)

**Layout:**
```
┌────────────────────────┐
│  🎁 Ваш промокод:      │
│                        │
│     [1 2 3 4 5]       │
│                        │
│  [Скопировать]         │
└────────────────────────┘
```

#### 3.5 ReplayButton Component
**Features:**
- Appears on game over (win/lose/draw)
- Prominent call-to-action button
- Hover/active states
- "Сыграть ещё раз" text

---

### Phase 4: Telegram Integration 📱

**Duration:** 1 hour

#### 4.1 Setup Telegram Bot
**Manual Steps (documented in README):**
1. Open Telegram, search for @BotFather
2. Send `/newbot` command
3. Choose bot name and username
4. Save bot token → Add to `.env` as `VITE_TELEGRAM_BOT_TOKEN`
5. Create public group/channel for notifications
6. Add bot to group as admin
7. Get chat ID (send message, check via API or bot)
8. Save chat ID → Add to `.env` as `VITE_TELEGRAM_CHAT_ID`

#### 4.2 Notification Utility (`src/utils/telegramNotifier.js`)

**🆕 Улучшенная версия (Context7 рекомендация):**

```javascript
/**
 * Отправляет сообщение в Telegram через Bot API
 * @param {string} message - Текст сообщения
 * @returns {Promise<{success: boolean, data?: any, error?: string}>}
 */
async function sendTelegramMessage(message) {
  const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;
  
  // Валидация конфигурации
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('❌ Telegram configuration missing');
    return { 
      success: false, 
      error: 'VITE_TELEGRAM_BOT_TOKEN or VITE_TELEGRAM_CHAT_ID not configured' 
    };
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
        parse_mode: 'HTML' // опционально: поддержка форматирования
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

export { sendTelegramMessage };
```

**Улучшения:**
1. ✅ Валидация переменных окружения
2. ✅ Возврат объекта результата `{ success, data/error }`
3. ✅ Детальное логирование для отладки
4. ✅ Обработка всех типов ошибок (сеть, API)
5. ✅ JSDoc документация
6. ✅ Поддержка HTML форматирования (опционально)

**Использование:**
```javascript
// В handlePlayerWin()
const result = await sendTelegramMessage(`Победа! Промокод выдан: ${code}`);

if (!result.success) {
  // Опционально: показать пользователю уведомление об ошибке
  console.warn('Не удалось отправить уведомление в Telegram');
}
```

**Messages:**
- Win: `Победа! Промокод выдан: ${promoCode}`
- Lose: `Проигрыш`

#### 4.3 Integration Points
- **On Player Win:** 
  1. Generate promo code
  2. Send Telegram notification (async)
  3. Display promo code to user
  
- **On Player Loss:**
  1. Send Telegram notification (async)
  2. Show "try again" message

---

### Phase 5: Promo Code Generation 🎟️

**Duration:** 30 minutes

#### 5.1 Generator Utility (`src/utils/promoCodeGenerator.js`)
```javascript
function generatePromoCode() {
  // Use crypto.getRandomValues for better randomness
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  
  // Generate 5-digit code (10000-99999)
  const code = (array[0] % 90000) + 10000;
  return code.toString();
}
```

**Features:**
- Cryptographically secure random
- Always 5 digits
- No storage/validation needed
- Called only on player win

---

### Phase 6: Game Flow Implementation 🔄

**Duration:** 1-2 hours

#### 6.1 Game Initialization
```javascript
function initializeGame() {
  setBoard(Array(9).fill(null));
  setCurrentPlayer('X');  // Player always starts
  setGameStatus('playing');
  setPromoCode(null);
}
```

#### 6.2 Player Move Handler

**🆕 С useCallback (Context7 рекомендация):**

```javascript
import { useCallback } from 'react';

const handleCellClick = useCallback((index) => {
  // Validation
  if (gameStatus !== 'playing') return;
  if (board[index] !== null) return;
  if (currentPlayer !== 'X') return;  // Wait for computer
  
  // Make move
  const newBoard = [...board];
  newBoard[index] = 'X';
  setBoard(newBoard);
  
  // Check outcome
  if (checkWinner(newBoard, 'X')) {
    handlePlayerWin();
    return;
  }
  
  if (checkDraw(newBoard)) {
    handleDraw();
    return;
  }
  
  // Computer's turn
  setCurrentPlayer('O');
  setTimeout(() => makeComputerMove(newBoard), 500);  // Brief delay
}, [board, gameStatus, currentPlayer]); // Dependencies

// Передать в GameBoard
<GameBoard board={board} onCellClick={handleCellClick} gameStatus={gameStatus} />
```

**Почему useCallback важен:**
- Без `useCallback`: функция создаётся заново при каждом рендере
- С `useCallback`: стабильная ссылка → предотвращает ре-рендер Cell компонентов
- Работает в паре с `React.memo` в Cell компоненте
- Заметное улучшение производительности

**Правило:** Используйте `useCallback` для функций, передаваемых в дочерние компоненты с `React.memo`

#### 6.3 Computer Move Handler
```javascript
function makeComputerMove(currentBoard) {
  const moveIndex = getComputerMove(currentBoard);
  
  const newBoard = [...currentBoard];
  newBoard[moveIndex] = 'O';
  setBoard(newBoard);
  
  // Check outcome
  if (checkWinner(newBoard, 'O')) {
    handlePlayerLoss();
    return;
  }
  
  if (checkDraw(newBoard)) {
    handleDraw();
    return;
  }
  
  // Player's turn
  setCurrentPlayer('X');
}
```

#### 6.4 Outcome Handlers
```javascript
function handlePlayerWin() {
  const code = generatePromoCode();
  setPromoCode(code);
  setGameStatus('won');
  sendTelegramMessage(`Победа! Промокод выдан: ${code}`);
}

function handlePlayerLoss() {
  setGameStatus('lost');
  sendTelegramMessage('Проигрыш');
}

function handleDraw() {
  setGameStatus('draw');
  // No Telegram notification for draw
}
```

---

### Phase 7: Styling & Responsive Design 💅

**Duration:** 2-3 hours

#### 7.1 Global Styles (`src/styles/global.css`)
- CSS Reset
- Box-sizing: border-box
- Font family: Inter or Poppins from Google Fonts
- Responsive base font size
- Mobile-first approach

#### 7.2 Theme Variables (`src/styles/theme.css`)
```css
:root {
  /* Primary colors - soft, appealing palette */
  --color-primary: #e91e63;      /* Rose */
  --color-secondary: #9c27b0;    /* Purple */
  --color-accent: #00bcd4;       /* Cyan */
  
  /* Neutrals */
  --color-bg: #fafafa;           /* Light gray */
  --color-surface: #ffffff;
  --color-text: #333333;
  --color-text-light: #757575;
  
  /* Game marks */
  --color-player: #e91e63;       /* Rose/Pink for player */
  --color-computer: #9c27b0;     /* Purple for computer */
  
  /* States */
  --color-success: #4caf50;
  --color-error: #f44336;
  --color-hover: rgba(233, 30, 99, 0.1);
  
  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;
  
  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 8px rgba(0,0,0,0.15);
  --shadow-lg: 0 8px 16px rgba(0,0,0,0.2);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
}
```

#### 7.3 Responsive Breakpoints
```css
/* Mobile-first */
.game-board {
  /* Mobile (default): 320px+ */
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  max-width: 100%;
}

@media (min-width: 768px) {
  /* Tablet */
  .game-board {
    gap: 12px;
    max-width: 400px;
  }
}

@media (min-width: 1024px) {
  /* Desktop */
  .game-board {
    gap: 16px;
    max-width: 450px;
  }
}
```

#### 7.4 Component-Specific Styles
Each component has its own `.module.css` file:
- Scoped styles (no conflicts)
- BEM-like naming within module
- Use CSS variables for consistency

---

### Phase 8: Testing & Quality Assurance 🧪

**Duration:** 1-2 hours

#### 8.1 Manual Testing Checklist
- [ ] Game starts with empty board
- [ ] Player can click any empty cell
- [ ] Computer responds after player move
- [ ] All 8 winning combinations work (player wins)
- [ ] All 8 winning combinations work (computer wins)
- [ ] Draw detection works (full board, no winner)
- [ ] Promo code displays on win
- [ ] Promo code is always 5 digits
- [ ] Telegram message sent on win (with code)
- [ ] Telegram message sent on loss
- [ ] Replay button works (resets game)
- [ ] Cannot click occupied cells
- [ ] Cannot click during computer's turn
- [ ] Hover effects work on available cells
- [ ] Mobile responsive (test on phone)
- [ ] Works in Chrome, Firefox, Safari, Edge

#### 8.2 Edge Cases
- [ ] Rapid clicking doesn't break game
- [ ] Network error doesn't crash app (Telegram API down)
- [ ] Multiple games in a row work correctly
- [ ] Game state doesn't persist incorrectly

#### 8.3 UX Testing
- [ ] Visually appealing for target audience
- [ ] Easy to understand without instructions
- [ ] Touch targets large enough on mobile (44px+)
- [ ] Feedback is immediate and clear
- [ ] Animations are smooth (not jarring)

---

### Phase 9: Documentation & Deployment 📝

**Duration:** 1 hour

#### 9.1 README.md

**🆕 Расширенная версия (Context7 рекомендации включены):**

```markdown
# Крестики-Нолики (Tic-Tac-Toe)

Игра в крестики-нолики против компьютера с интеграцией Telegram для уведомлений и выдачи промокодов.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create Telegram Bot:**
   - Откройте Telegram, найдите @BotFather
   - Отправьте `/newbot`
   - Следуйте инструкциям, выберите имя бота
   - Сохраните токен бота (формат: `110201543:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw`)

3. **Create Telegram Group/Channel:**
   - Создайте публичный канал или группу
   - Добавьте бота как администратора

4. **Get Chat ID:**
   
   **Вариант 1 - через API:**
   - Отправьте любое сообщение в канал/группу
   - Откройте в браузере:
     ```
     https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
     ```
   - Найдите поле `"chat":{"id":...}` в JSON
   - Скопируйте значение `id` (может быть отрицательным)
   
   **Вариант 2 - через @userinfobot:**
   - Найдите в Telegram бот @userinfobot
   - Перешлите сообщение из вашего канала/группы этому боту
   - Бот покажет Chat ID

5. **Configure Environment Variables:**
   
   Создайте файл `.env` в корне проекта:
   ```env
   VITE_TELEGRAM_BOT_TOKEN=ваш_токен_бота
   VITE_TELEGRAM_CHAT_ID=ваш_chat_id
   ```

6. **Run locally:**
   ```bash
   npm run dev
   ```
   
   Откроется браузер на `http://localhost:3000`

7. **Build for production:**
   ```bash
   npm run build
   npm run preview  # тестирование production build
   ```

## 🏗️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** CSS Modules
- **Telegram:** Bot API (direct fetch)
- **Deployment:** Vercel/Netlify

## 📁 Project Structure

```
src/
├── components/       # React компоненты
├── hooks/           # Custom hooks (useGameState)
├── utils/           # Утилиты (AI, telegram, game logic)
├── styles/          # Глобальные стили
└── vite-env.d.ts   # TypeScript типы для env vars
```

## 🎮 Features

- ✅ Игра против умного AI противника
- ✅ Генерация 5-значных промокодов при победе
- ✅ Уведомления в Telegram о результатах игры
- ✅ Адаптивный дизайн для мобильных устройств
- ✅ Оптимизированная производительность (React.memo, useCallback)

## 🚀 Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variables in Vercel Dashboard:
   - Settings → Environment Variables
   - Add `VITE_TELEGRAM_BOT_TOKEN`
   - Add `VITE_TELEGRAM_CHAT_ID`

5. Redeploy:
   ```bash
   vercel --prod
   ```

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables in Settings

## 🐛 Troubleshooting

### Telegram уведомления не работают

1. Проверьте `.env` файл (правильные токен и chat_id)
2. Убедитесь, что бот добавлен в группу/канал как администратор
3. Проверьте консоль браузера на ошибки
4. Используйте `getUpdates` API для отладки

### Игра не запускается

1. Убедитесь, что установлены зависимости: `npm install`
2. Проверьте версию Node.js: `node --version` (требуется >= 14)
3. Очистите кэш: `rm -rf node_modules && npm install`

## 📝 Development Notes

- Environment variables требуют перезапуска dev сервера
- TypeScript типы в `vite-env.d.ts` для IntelliSense
- Custom hook `useGameState` инкапсулирует игровую логику
- Cell компонент использует `React.memo` для оптимизации

## 📚 Documentation

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Telegram Bot API](https://core.telegram.org/bots/api)

## 📄 License

MIT
```

#### 9.2 Deployment to Vercel
**Steps:**
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `VITE_TELEGRAM_BOT_TOKEN`
   - `VITE_TELEGRAM_CHAT_ID`
4. Deploy (automatic on push)

**Alternative: Netlify**
Similar process, also supports environment variables

#### 9.3 .env.example
```
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_here
VITE_TELEGRAM_CHAT_ID=your_chat_id_here
```

---

## 🎯 COMPONENT CHECKLIST

### Core Components (Must Have)
- [ ] `App.jsx` - Main game container with state management
- [ ] `GameBoard.jsx` - 3x3 grid of cells
- [ ] `Cell.jsx` - 🆕 Individual cell with X/O display (с React.memo)
- [ ] `StatusDisplay.jsx` - Current turn / game outcome
- [ ] `PromoCodeDisplay.jsx` - Promo code on win
- [ ] `ReplayButton.jsx` - Reset game button

### Utility Modules (Must Have)
- [ ] `gameLogic.js` - Win/draw detection, available moves
- [ ] `computerAI.js` - Smart random AI algorithm
- [ ] `promoCodeGenerator.js` - Random 5-digit code
- [ ] `telegramNotifier.js` - 🆕 Send messages to Telegram (улучшенная версия)

### Custom Hooks (Optional but Recommended)
- [ ] `hooks/useGameState.js` - 🆕 Game state management hook

### Styles (Must Have)
- [ ] `global.css` - Reset, base styles
- [ ] `theme.css` - CSS variables for colors/spacing
- [ ] Component-specific `.module.css` files

### Configuration (Must Have)
- [ ] `package.json` - Dependencies
- [ ] `vite.config.js` - 🆕 Build config (с оптимизациями)
- [ ] `vite-env.d.ts` - 🆕 TypeScript типы для env vars
- [ ] `.env` - Environment variables (not committed)
- [ ] `.env.example` - Template for env vars
- [ ] `.gitignore` - Exclude .env, node_modules, dist
- [ ] `README.md` - 🆕 Setup instructions (расширенная версия)

---

## 📅 IMPLEMENTATION TIMELINE

### Session 1: Foundation (1-2 hours)
- [x] Project planning (completed)
- [ ] Initialize Vite + React project
- [ ] Set up project structure
- [ ] Create component files (empty)
- [ ] Configure environment

### Session 2: Game Logic (2-3 hours)
- [ ] Implement game state in App.jsx
- [ ] Build gameLogic.js utilities
- [ ] Build computerAI.js
- [ ] Test game logic in console

### Session 3: UI Components (3-4 hours)
- [ ] GameBoard component + styles
- [ ] Cell component + styles
- [ ] StatusDisplay component
- [ ] PromoCodeDisplay component
- [ ] ReplayButton component
- [ ] Global styles + theme

### Session 4: Integration (2-3 hours)
- [ ] Promo code generator
- [ ] Telegram notifier
- [ ] Wire up game flow
- [ ] Test full game cycle

### Session 5: Polish & Deploy (2-3 hours)
- [ ] Responsive design fixes
- [ ] Animations & transitions
- [ ] Cross-browser testing
- [ ] Documentation
- [ ] Deploy to Vercel/Netlify

**Total Estimated Time:** 10-15 hours

---

## ⚠️ TECHNICAL RISKS & MITIGATIONS

### Risk 1: Telegram Bot Token Exposure (Client-Side)
**Severity:** HIGH
**Impact:** Token could be extracted from client code
**Mitigation:** 
- For MVP: Accept risk, document in README
- For Production: Move to serverless function (Vercel/Netlify Functions)
- Alternative: Use environment variables, don't commit to Git

### Risk 2: AI Too Easy/Hard
**Severity:** MEDIUM
**Impact:** Game not engaging
**Mitigation:**
- Implement "smart random" algorithm (balanced)
- Test with target audience
- Adjustable difficulty in future version

### Risk 3: Telegram API Rate Limits
**Severity:** LOW
**Impact:** Messages may fail if too many games
**Mitigation:**
- Handle errors gracefully (don't crash game)
- Consider throttling in future
- Show user feedback if notification fails

### Risk 4: Cross-Browser Compatibility
**Severity:** LOW
**Impact:** May not work in older browsers
**Mitigation:**
- Use standard APIs (no experimental features)
- Test in major browsers
- Add browser compatibility note to README

---

## 🔄 CREATIVE PHASE NOTES

**UI/UX Design Decisions Required:**

1. **Color Palette** - Needs finalization
   - Primary: Rose/Pink vs Lavender vs Mint?
   - Recommend: Rose (#e91e63) as primary
   
2. **Typography** - Font selection
   - Options: Inter, Poppins, Nunito
   - Recommend: Poppins (friendly, modern)

3. **Animations** - Level of animation
   - Minimal: Transitions only
   - Moderate: Transitions + entrance effects
   - Rich: + Confetti on win
   - Recommend: Moderate

4. **Promo Code Display** - Visual treatment
   - Simple card with code
   - Decorative card with icons
   - Full-screen celebration modal
   - Recommend: Decorative card (not intrusive)

**These will be addressed in Creative Phase if needed.**

---

## Task Checklist

- [x] Initialize Memory Bank structure
- [x] Create project brief
- [x] Determine task complexity
- [x] Complete planning phase ✅
- [x] Document technology decisions ✅
- [x] Validate plan with Context7 ✅
- [x] Apply Context7 recommendations ✅
- [ ] Complete creative phase (UI/UX refinement - опционально)
- [ ] Initialize React project
- [ ] Configure Vite with optimizations 🆕
- [ ] Create TypeScript env types 🆕
- [ ] Implement game logic
- [ ] Build UI components (с React.memo) 🆕
- [ ] Integrate Telegram (улучшенная версия) 🆕
- [ ] Optionally: Create useGameState hook 🆕
- [ ] Test & deploy

---

## 🆕 Context7 Improvements Applied

**Performance Optimization:**
- ✅ React.memo для Cell компонента
- ✅ useCallback для обработчиков событий
- ✅ Vite config с оптимизациями сборки

**Developer Experience:**
- ✅ TypeScript типы для env переменных (IntelliSense)
- ✅ Детальная обработка ошибок в telegramNotifier
- ✅ Расширенный README с troubleshooting

**Code Quality:**
- ✅ Custom Hook useGameState (опционально)
- ✅ JSDoc документация
- ✅ Валидация конфигурации

**Все изменения обратно совместимы и не нарушают базовый план.**
