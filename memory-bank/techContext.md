# Technical Context

**Last Updated:** December 14, 2025
**Project:** Крестики-нолики (Tic-Tac-Toc Game)

---

## Development Environment

### Platform
- **Operating System:** Windows 10 (10.0.26100)
- **Shell:** PowerShell
- **IDE:** Cursor
- **Version Control:** Git (repository initialized)

### Project Structure
```
c:\Projects\Крестики нолики\
├── .gitignore
├── memory-bank/
│   ├── creative/
│   ├── reflection/
│   ├── archive/
│   ├── projectbrief.md
│   ├── tasks.md
│   ├── activeContext.md
│   ├── progress.md
│   ├── productContext.md
│   ├── techContext.md (this file)
│   └── systemPatterns.md (to be created)
└── (project files - to be created)
```

---

## Technology Stack (To Be Determined)

### Frontend Options

**Option 1: Vanilla HTML/CSS/JavaScript**
- ✅ Simple, no build process
- ✅ Fast loading
- ✅ Easy deployment
- ❌ More manual DOM manipulation

**Option 2: React**
- ✅ Component-based architecture
- ✅ State management
- ✅ Rich ecosystem
- ❌ Build process required
- ❌ Heavier bundle size

**Option 3: Vue.js**
- ✅ Gentle learning curve
- ✅ Component-based
- ✅ Good for single-page apps
- ❌ Build process required

**Recommendation:** TBD based on requirements discussion

### Backend/API Options

**Option 1: Serverless (Client-side only)**
- ✅ No server maintenance
- ✅ Simple deployment
- ❌ Telegram bot token exposed (security concern)
- ❌ No promo code persistence

**Option 2: Node.js Backend**
- ✅ Secure token storage
- ✅ Promo code management
- ✅ Same language as frontend (if using JS)
- ❌ Requires hosting
- ❌ More complex deployment

**Option 3: Python Backend**
- ✅ Simple Telegram bot libraries
- ✅ Easy promo code logic
- ❌ Different language from frontend
- ❌ Requires hosting

**Recommendation:** TBD - likely needs backend for security

---

## Required Integrations

### Telegram Bot API

**Documentation:** https://core.telegram.org/bots/api

**Requirements:**
- Bot token (needs to be created)
- Send message endpoint
- Chat ID configuration

**Message Format:**
- Win: "Победа! Промокод выдан: [код]"
- Lose: "Проигрыш"

**Implementation Considerations:**
- Token security (environment variables)
- Error handling (network failures)
- Rate limiting awareness
- Async message sending

---

## Architecture Considerations

### Game State Management

**State Requirements:**
- Current board state (9 cells)
- Current player turn (Player/Computer)
- Game status (in-progress, won, lost, draw)
- Generated promo code (on win)

**State Management Options:**
1. React state/hooks
2. Vue reactive data
3. Vanilla JS object with event listeners
4. State management library (Redux, Vuex)

### Component Breakdown (Preliminary)

```
App/Root
├── GameBoard
│   └── Cell (x9)
├── StatusDisplay
│   ├── CurrentTurn
│   └── GameMessage
├── PromoCodeDisplay (conditional)
├── ReplayButton (conditional)
└── TelegramNotification (invisible/backend)
```

---

## Technical Requirements

### Functional Requirements

1. **Game Logic**
   - Tic-Tac-Toe rules implementation
   - Win detection (8 possible winning combinations)
   - Draw detection
   - Computer AI move generation

2. **Promo Code System**
   - Generate random 5-digit codes
   - Display prominently on win
   - Possibly store/track codes

3. **Telegram Integration**
   - HTTP requests to Telegram API
   - Message sending on win/lose
   - Error handling

4. **UI/UX**
   - Responsive design
   - Click/tap interactions
   - Visual feedback
   - Animations (optional but recommended)

### Non-Functional Requirements

1. **Performance**
   - Instant move response (< 100ms)
   - Fast page load (< 2s)
   - Smooth animations (60fps)

2. **Reliability**
   - Telegram message delivery (retry logic)
   - No game state corruption
   - Proper error handling

3. **Security**
   - Telegram bot token protection
   - Prevent promo code prediction
   - No cheating exploits

4. **Usability**
   - Mobile-friendly (touch targets > 44px)
   - Clear visual feedback
   - Accessible (ARIA labels)

---

## Development Workflow

### Phase 1: Planning & Design
- [ ] Finalize technology stack
- [ ] Design UI mockups
- [ ] Define API contracts
- [ ] Set up development environment

### Phase 2: Implementation
- [ ] Set up project boilerplate
- [ ] Implement game logic
- [ ] Build UI components
- [ ] Integrate Telegram bot
- [ ] Add promo code generation

### Phase 3: Testing
- [ ] Manual gameplay testing
- [ ] Telegram integration testing
- [ ] Cross-browser testing
- [ ] Mobile responsiveness testing

### Phase 4: Deployment
- [ ] Choose hosting solution
- [ ] Deploy application
- [ ] Configure Telegram bot
- [ ] Smoke testing in production

---

## Dependencies & Libraries

### Confirmed
- Telegram Bot API (no library needed, uses HTTP)

### To Be Determined
- Frontend framework (React/Vue/Vanilla)
- Build tools (Webpack/Vite/none)
- CSS framework (optional: Tailwind, Bootstrap)
- HTTP client (fetch/axios)
- Testing framework (Jest/Vitest)

---

## Deployment Considerations

### Hosting Options

**Frontend:**
- Netlify (free tier, easy deployment)
- Vercel (free tier, great for React/Vue)
- GitHub Pages (free, static only)
- Traditional web hosting

**Backend (if needed):**
- Heroku (free tier deprecated, but simple)
- Railway (free tier available)
- Vercel serverless functions
- AWS Lambda / API Gateway

### Environment Variables
- `TELEGRAM_BOT_TOKEN` (required)
- `TELEGRAM_CHAT_ID` (required)
- Other config as needed

---

## API Contracts (Draft)

### Telegram Bot Endpoint

**Send Message:**
```
POST https://api.telegram.org/bot<TOKEN>/sendMessage
Content-Type: application/json

{
  "chat_id": "<CHAT_ID>",
  "text": "Победа! Промокод выдан: 12345"
}
```

### Game State (Internal)

```typescript
interface GameState {
  board: ('X' | 'O' | null)[];  // length 9
  currentPlayer: 'X' | 'O';
  status: 'playing' | 'won' | 'lost' | 'draw';
  promoCode: string | null;
}
```

---

## Security Considerations

1. **Telegram Bot Token**
   - Never commit to Git (.gitignore)
   - Use environment variables
   - Server-side only (if possible)

2. **Promo Codes**
   - Cryptographically random generation
   - Prevent enumeration attacks
   - Consider expiration/single-use

3. **Client-Side Validation**
   - Don't trust client for game results
   - Verify win conditions server-side (if backend)

---

## Testing Strategy

### Unit Tests
- Game logic (win detection, move validation)
- Promo code generation
- AI move generation

### Integration Tests
- Telegram API communication
- Full game flow (play → win → notification)

### Manual Tests
- UI/UX testing with target audience
- Cross-browser compatibility
- Mobile device testing
- Telegram message delivery

---

## Known Technical Risks

1. **Telegram API Reliability**
   - Risk: Messages may fail to send
   - Mitigation: Retry logic, error handling, user feedback

2. **Client-Side Token Exposure**
   - Risk: Bot token visible if no backend
   - Mitigation: Implement backend or serverless functions

3. **Promo Code Security**
   - Risk: Predictable codes could be gamed
   - Mitigation: Cryptographic random generation, tracking

4. **Cross-Browser Compatibility**
   - Risk: Different behavior in different browsers
   - Mitigation: Use standard APIs, test thoroughly

---

## Documentation Needs

### For Developers
- Setup instructions (README.md)
- API documentation
- Component documentation
- Deployment guide

### For Users
- How to play (optional, should be intuitive)
- What promo codes are for
- Privacy policy (if collecting data)

---

## Next Steps (Technical)

1. **Decision Point:** Choose technology stack
   - Frontend framework
   - Backend requirement
   - Hosting solution

2. **Setup:** Initialize project structure
   - Install dependencies
   - Configure build tools
   - Set up Git properly

3. **Telegram Bot:** Create and configure bot
   - Talk to @BotFather on Telegram
   - Get bot token
   - Determine chat ID for notifications

4. **Development:** Begin implementation
   - Follow planned architecture
   - Test incrementally
   - Document as you go
