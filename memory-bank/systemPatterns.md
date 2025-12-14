# System Patterns

**Last Updated:** December 14, 2025
**Project:** Крестики-нолики (Tic-Tac-Toe Game)

---

## Architecture Patterns

### Overall Architecture (To Be Finalized)

**Pattern:** Client-Server Architecture (Likely)

```
┌─────────────────┐
│   Frontend      │
│   (Browser)     │
│                 │
│ - Game Board    │
│ - Game Logic    │
│ - UI/UX         │
└────────┬────────┘
         │ HTTP
         ↓
┌─────────────────┐
│   Backend       │
│   (Optional)    │
│                 │
│ - Bot Token     │
│ - Promo Codes   │
└────────┬────────┘
         │ HTTPS
         ↓
┌─────────────────┐
│ Telegram API    │
│                 │
│ - Notifications │
└─────────────────┘
```

---

## Design Patterns

### Game State Management

**Pattern:** State Machine

```
States:
- IDLE (waiting for player move)
- PLAYER_TURN (player can move)
- COMPUTER_THINKING (brief delay)
- COMPUTER_TURN (computer moves)
- GAME_OVER_WIN (player won)
- GAME_OVER_LOSE (player lost)
- GAME_OVER_DRAW (draw)

Transitions:
IDLE → PLAYER_TURN (game start)
PLAYER_TURN → COMPUTER_THINKING (player moves)
COMPUTER_THINKING → COMPUTER_TURN (after delay)
COMPUTER_TURN → PLAYER_TURN (if game continues)
COMPUTER_TURN → GAME_OVER_WIN (player wins)
COMPUTER_TURN → GAME_OVER_LOSE (computer wins)
COMPUTER_TURN → GAME_OVER_DRAW (draw)
PLAYER_TURN → GAME_OVER_WIN (player wins on their turn)
GAME_OVER_* → IDLE (reset/replay)
```

### Win Detection

**Pattern:** Strategy Pattern with Predefined Winning Combinations

```javascript
const WINNING_COMBINATIONS = [
  [0, 1, 2], // Row 1
  [3, 4, 5], // Row 2
  [6, 7, 8], // Row 3
  [0, 3, 6], // Col 1
  [1, 4, 7], // Col 2
  [2, 5, 8], // Col 3
  [0, 4, 8], // Diagonal \
  [2, 4, 6]  // Diagonal /
];

function checkWin(board, player) {
  return WINNING_COMBINATIONS.some(combination =>
    combination.every(index => board[index] === player)
  );
}
```

### Computer AI

**Pattern:** Strategy Pattern (Multiple AI Strategies Possible)

```
Strategy 1: Random Move
- Pick random available cell
- Simple but not challenging

Strategy 2: Minimax Algorithm
- Optimal play
- Never loses
- Might be too hard for casual players

Strategy 3: Smart Random (Recommended)
- Check for winning move
- Block player's winning move
- Otherwise random
- Balanced difficulty
```

---

## Code Organization Patterns

### Module Pattern (If using vanilla JS)

```javascript
const TicTacToeGame = (function() {
  // Private variables and functions
  let board = Array(9).fill(null);
  let gameStatus = 'playing';
  
  // Private functions
  function checkWinner() { /* ... */ }
  function makeComputerMove() { /* ... */ }
  
  // Public API
  return {
    makeMove: function(index) { /* ... */ },
    reset: function() { /* ... */ },
    getBoard: function() { return [...board]; }
  };
})();
```

### Component Pattern (If using React/Vue)

```
GameBoard Component
├── State: board, currentPlayer, gameStatus, promoCode
├── Methods: handleCellClick, resetGame
└── Child Components:
    ├── Cell (x9)
    ├── StatusMessage
    ├── PromoCodeDisplay
    └── ReplayButton
```

---

## Data Flow Patterns

### Unidirectional Data Flow

```
User Action (Click Cell)
    ↓
Update Game State
    ↓
Check Win/Lose/Draw
    ↓
Update UI
    ↓
Trigger Computer Move (if game continues)
    ↓
Update Game State
    ↓
Check Win/Lose/Draw
    ↓
Update UI
    ↓
Send Telegram Notification (if game over)
```

---

## API Integration Patterns

### Telegram Notification Pattern

**Pattern:** Fire-and-Forget with Error Handling

```javascript
async function sendTelegramNotification(message) {
  try {
    const response = await fetch(TELEGRAM_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message
      })
    });
    
    if (!response.ok) {
      console.error('Telegram notification failed');
      // Optionally: Show user a warning
    }
  } catch (error) {
    console.error('Telegram API error:', error);
    // Don't block game flow
  }
}

// Usage
function handleGameWin(promoCode) {
  sendTelegramNotification(`Победа! Промокод выдан: ${promoCode}`);
  displayPromoCode(promoCode);
}
```

---

## Error Handling Patterns

### Graceful Degradation

```javascript
// Telegram notification fails → Game still works
function sendNotificationWithFallback(message) {
  sendTelegramNotification(message)
    .catch(error => {
      console.error('Notification failed:', error);
      // Game continues normally
      // Optionally show warning to user
    });
}
```

### Validation Pattern

```javascript
function isValidMove(board, index) {
  // Check bounds
  if (index < 0 || index > 8) return false;
  
  // Check if cell is empty
  if (board[index] !== null) return false;
  
  // Check if game is over
  if (gameStatus !== 'playing') return false;
  
  return true;
}
```

---

## UI/UX Patterns

### Immediate Feedback Pattern

```
User clicks cell
    ↓ Immediate (< 50ms)
Visual feedback (highlight/scale)
    ↓ Immediate
Update board with player mark
    ↓ Brief delay (200-500ms)
Computer move
    ↓ Immediate
Update board with computer mark
```

### Progressive Enhancement

```
Basic Functionality:
- Game works without animations
- Game works without fancy styling
- Core gameplay is always functional

Enhanced Experience:
- Smooth animations
- Hover effects
- Transition effects
- Victory celebrations
```

---

## Security Patterns

### Environment Variable Pattern

```javascript
// Never commit these values
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Validate at startup
if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  throw new Error('Missing required environment variables');
}
```

### Secure Random Pattern

```javascript
function generatePromoCode() {
  // Use cryptographically secure random
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  
  // Convert to 5-digit code
  const code = (array[0] % 90000) + 10000;
  return code.toString();
}
```

---

## Testing Patterns

### Test Structure Pattern

```javascript
describe('Game Logic', () => {
  describe('Win Detection', () => {
    test('detects horizontal win', () => { /* ... */ });
    test('detects vertical win', () => { /* ... */ });
    test('detects diagonal win', () => { /* ... */ });
  });
  
  describe('Computer AI', () => {
    test('blocks player winning move', () => { /* ... */ });
    test('takes winning move', () => { /* ... */ });
  });
});
```

---

## Performance Patterns

### Memoization for Win Detection

```javascript
// Cache win check results
const winCache = new Map();

function checkWinCached(board, player) {
  const key = board.join('') + player;
  if (winCache.has(key)) {
    return winCache.get(key);
  }
  
  const result = checkWin(board, player);
  winCache.set(key, result);
  return result;
}
```

### Debouncing (If needed)

```javascript
// Prevent rapid clicks
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}
```

---

## Deployment Patterns

### Configuration Management

```javascript
const config = {
  development: {
    apiUrl: 'http://localhost:3000',
    telegramDebug: true
  },
  production: {
    apiUrl: 'https://api.example.com',
    telegramDebug: false
  }
};

const env = process.env.NODE_ENV || 'development';
export default config[env];
```

---

## Code Style Patterns

### Naming Conventions

```javascript
// Components: PascalCase
const GameBoard = () => { /* ... */ };

// Functions: camelCase
function makeComputerMove() { /* ... */ }

// Constants: UPPER_SNAKE_CASE
const WINNING_COMBINATIONS = [ /* ... */ ];

// CSS Classes: kebab-case
<div className="game-board">
```

### File Organization

```
src/
├── components/
│   ├── GameBoard.jsx
│   ├── Cell.jsx
│   ├── StatusDisplay.jsx
│   └── PromoCodeDisplay.jsx
├── utils/
│   ├── gameLogic.js
│   ├── computerAI.js
│   ├── promoCode.js
│   └── telegram.js
├── styles/
│   ├── main.css
│   └── components.css
├── config/
│   └── config.js
└── App.jsx
```

---

## Documentation Patterns

### Inline Comments

```javascript
/**
 * Generates a random 5-digit promotional code
 * @returns {string} A 5-digit numeric code
 */
function generatePromoCode() {
  // Implementation
}
```

### README Structure

```markdown
# Project Name

## Quick Start
## Features
## Tech Stack
## Development
## Deployment
## Configuration
## API Reference
## License
```

---

## Monitoring & Logging Patterns

### Structured Logging

```javascript
function logGameEvent(eventType, data) {
  console.log(JSON.stringify({
    timestamp: new Date().toISOString(),
    event: eventType,
    data: data
  }));
}

// Usage
logGameEvent('game_start', {});
logGameEvent('game_win', { promoCode: '12345' });
logGameEvent('telegram_sent', { status: 'success' });
```

---

## Notes

- Patterns will be refined during implementation
- Choose patterns that fit the selected technology stack
- Prioritize simplicity and maintainability
- Document deviations from standard patterns
