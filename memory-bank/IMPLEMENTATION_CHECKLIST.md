# Implementation Checklist

**Project:** Крестики-нолики (Tic-Tac-Toe Game)
**Status:** Ready to Start
**Last Updated:** December 14, 2025

---

## 🚀 SESSION 1: Foundation (1-2 hours) 🆕 UPDATED

### Project Setup
- [ ] Run `npm create vite@latest . -- --template react`
- [ ] Run `npm install`
- [ ] Verify dev server works (`npm run dev`)
- [ ] Update `.gitignore` to include `.env`

### 🆕 Vite Configuration (Context7 рекомендация)
- [ ] Create/update `vite.config.js` with optimizations
  - [ ] Configure build target and minification
  - [ ] Set up manual chunks for vendor code
  - [ ] Configure dev server (port 3000, auto-open)
  - [ ] Set up preview server
- [ ] Create `src/vite-env.d.ts` for TypeScript env types
  - [ ] Define `ImportMetaEnv` interface
  - [ ] Add VITE_TELEGRAM_BOT_TOKEN type
  - [ ] Add VITE_TELEGRAM_CHAT_ID type

### File Structure Creation
- [ ] Create `src/components/` directory
- [ ] Create `src/components/GameBoard/` directory
- [ ] Create `src/components/StatusDisplay/` directory
- [ ] Create `src/components/PromoCodeDisplay/` directory
- [ ] Create `src/components/ReplayButton/` directory
- [ ] Create `src/utils/` directory
- [ ] Create `src/hooks/` directory 🆕 (для useGameState)
- [ ] Create `src/styles/` directory

### Configuration Files
- [ ] Create `.env.example` file
- [ ] Create `.env` file (add to .gitignore)
- [ ] Add environment variables:
  - `VITE_TELEGRAM_BOT_TOKEN=`
  - `VITE_TELEGRAM_CHAT_ID=`

### Documentation
- [ ] Create `README.md` with:
  - Project description
  - Setup instructions
  - Telegram bot setup guide
  - Local development guide

**Session 1 Complete:** ✅ / ❌

---

## 🎮 SESSION 2: Game Logic (2-3 hours) 🆕 UPDATED

### Game Logic Utilities (`src/utils/gameLogic.js`)
- [ ] Create file `src/utils/gameLogic.js`
- [ ] Define `WINNING_COMBINATIONS` constant (8 combinations)
- [ ] Implement `checkWinner(board, player)` function
- [ ] Implement `checkDraw(board)` function
- [ ] Implement `getAvailableMoves(board)` function
- [ ] Test functions in console/browser

### 🆕 Optional: Custom Hook (`src/hooks/useGameState.js`)
- [ ] Create file `src/hooks/useGameState.js`
- [ ] Import necessary dependencies (useState, useCallback)
- [ ] Implement game state management
- [ ] Implement `handlePlayerMove` with useCallback
- [ ] Implement `resetGame` with useCallback
- [ ] Export hook for use in App.jsx
- [ ] **Note:** Это опционально, но рекомендуется для чистого кода

### Computer AI (`src/utils/computerAI.js`)
- [ ] Create file `src/utils/computerAI.js`
- [ ] Implement `findWinningMove(board, player)` helper
- [ ] Implement `findBlockingMove(board)` helper
- [ ] Implement `getComputerMove(board)` main function:
  - [ ] Check for winning move
  - [ ] Check for blocking move
  - [ ] Prefer center if available
  - [ ] Random move as fallback
- [ ] Test AI logic in console

### Game State in App.jsx
- [ ] Import necessary hooks (useState)
- [ ] Define state variables:
  - [ ] `board` - Array(9).fill(null)
  - [ ] `currentPlayer` - 'X' or 'O'
  - [ ] `gameStatus` - 'playing', 'won', 'lost', 'draw'
  - [ ] `promoCode` - null or string
- [ ] Implement `initializeGame()` function
- [ ] Implement `handleCellClick(index)` function
- [ ] Implement `makeComputerMove(currentBoard)` function
- [ ] Implement outcome handlers:
  - [ ] `handlePlayerWin()`
  - [ ] `handlePlayerLoss()`
  - [ ] `handleDraw()`

**Session 2 Complete:** ✅ / ❌

---

## 🎨 SESSION 3: UI Components (3-4 hours)

### Global Styles
- [ ] Create `src/styles/global.css`
  - [ ] CSS reset
  - [ ] Box-sizing: border-box
  - [ ] Import Google Font (Poppins or Inter)
  - [ ] Base font styles
- [ ] Create `src/styles/theme.css`
  - [ ] Define CSS variables (colors, spacing, shadows)
  - [ ] Color palette for target audience
- [ ] Import global styles in `main.jsx`

### GameBoard Component
- [ ] Create `src/components/GameBoard/GameBoard.jsx`
- [ ] Create `src/components/GameBoard/GameBoard.module.css`
- [ ] Implement GameBoard component:
  - [ ] Accept `board`, `onCellClick`, `gameStatus` props
  - [ ] Render 3x3 grid with CSS Grid
  - [ ] Map over board array to render Cells
- [ ] Style GameBoard:
  - [ ] Grid layout
  - [ ] Responsive sizing
  - [ ] Padding and shadows

### Cell Component 🆕 UPDATED
- [ ] Create `src/components/GameBoard/Cell.jsx`
- [ ] Create `src/components/GameBoard/Cell.module.css`
- [ ] 🆕 Import `memo` from React
- [ ] Implement Cell component with React.memo:
  - [ ] Wrap component with `memo()`
  - [ ] Accept `value`, `onClick`, `disabled` props
  - [ ] Render X, O, or empty
  - [ ] Handle click events
- [ ] Style Cell:
  - [ ] Square aspect ratio
  - [ ] Hover effects (if not disabled)
  - [ ] X and O styling (custom marks, not text)
  - [ ] Transition animations
- [ ] **Performance note:** React.memo prevents re-renders when props don't change

### StatusDisplay Component
- [ ] Create `src/components/StatusDisplay/StatusDisplay.jsx`
- [ ] Create `src/components/StatusDisplay/StatusDisplay.module.css`
- [ ] Implement StatusDisplay:
  - [ ] Accept `gameStatus`, `currentPlayer` props
  - [ ] Display appropriate message
  - [ ] Animated transitions between states
- [ ] Style StatusDisplay:
  - [ ] Centered text
  - [ ] Prominent typography
  - [ ] Color-coded messages

### PromoCodeDisplay Component
- [ ] Create `src/components/PromoCodeDisplay/PromoCodeDisplay.jsx`
- [ ] Create `src/components/PromoCodeDisplay/PromoCodeDisplay.module.css`
- [ ] Implement PromoCodeDisplay:
  - [ ] Accept `promoCode` prop
  - [ ] Display code prominently
  - [ ] Copy-to-clipboard button
  - [ ] Only render if promoCode exists
- [ ] Style PromoCodeDisplay:
  - [ ] Card layout with shadow
  - [ ] Large, readable code
  - [ ] Decorative elements
  - [ ] Entrance animation (scale + fade)

### ReplayButton Component
- [ ] Create `src/components/ReplayButton/ReplayButton.jsx`
- [ ] Create `src/components/ReplayButton/ReplayButton.module.css`
- [ ] Implement ReplayButton:
  - [ ] Accept `onClick` prop
  - [ ] "Сыграть ещё раз" text
  - [ ] Only render if game over
- [ ] Style ReplayButton:
  - [ ] Prominent CTA button
  - [ ] Hover and active states
  - [ ] Smooth transitions

### Wire Components in App.jsx 🆕 UPDATED
- [ ] Import all components
- [ ] 🆕 Import `useCallback` from React
- [ ] 🆕 Wrap `handleCellClick` with useCallback
- [ ] 🆕 Add correct dependencies to useCallback
- [ ] Render components in correct layout
- [ ] Pass props correctly (stable references from useCallback)
- [ ] Test component interactions
- [ ] **Performance note:** useCallback + React.memo = no unnecessary re-renders

**Session 3 Complete:** ✅ / ❌

---

## 📱 SESSION 4: Integration (2-3 hours)

### Promo Code Generator
- [ ] Create `src/utils/promoCodeGenerator.js`
- [ ] Implement `generatePromoCode()` function:
  - [ ] Use `crypto.getRandomValues()`
  - [ ] Generate 5-digit code (10000-99999)
  - [ ] Return as string
- [ ] Test generation (console log multiple codes)

### Telegram Notifier 🆕 IMPROVED
- [ ] Create `src/utils/telegramNotifier.js`
- [ ] Implement improved `sendTelegramMessage(message)` function:
  - [ ] Get bot token from `import.meta.env.VITE_TELEGRAM_BOT_TOKEN`
  - [ ] Get chat ID from `import.meta.env.VITE_TELEGRAM_CHAT_ID`
  - [ ] 🆕 Validate configuration (check token and chat_id exist)
  - [ ] Construct Telegram API URL
  - [ ] 🆕 Add proper headers (Content-Type, Accept)
  - [ ] Use `fetch()` to POST message with parse_mode support
  - [ ] 🆕 Parse response JSON
  - [ ] 🆕 Return result object `{ success, data/error }`
  - [ ] 🆕 Add detailed logging (console.log/error with emojis)
  - [ ] Handle all error types (network, API, validation)
- [ ] Test with dummy message (check Telegram and console output)

### Telegram Bot Setup (Manual)
- [ ] Open Telegram, find @BotFather
- [ ] Send `/newbot` command
- [ ] Choose bot name and username
- [ ] Copy bot token → Add to `.env`
- [ ] Create public group or channel
- [ ] Add bot to group as admin
- [ ] Get chat ID (send test message, use API or bot)
- [ ] Copy chat ID → Add to `.env`
- [ ] Restart dev server (to load new env vars)

### Integration in App.jsx
- [ ] Import `generatePromoCode`
- [ ] Import `sendTelegramMessage`
- [ ] Update `handlePlayerWin()`:
  - [ ] Generate promo code
  - [ ] Set promo code state
  - [ ] Send Telegram message with code
- [ ] Update `handlePlayerLoss()`:
  - [ ] Send Telegram message ("Проигрыш")

### Full Game Flow Testing
- [ ] Play game until win → Check Telegram notification
- [ ] Play game until loss → Check Telegram notification
- [ ] Play game until draw → No notification (correct)
- [ ] Test replay button
- [ ] Test multiple games in a row

**Session 4 Complete:** ✅ / ❌

---

## 💅 SESSION 5: Polish & Deploy (2-3 hours)

### Responsive Design
- [ ] Test on mobile viewport (DevTools)
- [ ] Adjust cell sizes for mobile
- [ ] Check touch target sizes (min 44px)
- [ ] Test landscape orientation
- [ ] Fix any layout issues

### Animations & Transitions
- [ ] Add transition to cell fill (when X or O appears)
- [ ] Add entrance animation to PromoCodeDisplay
- [ ] Add hover effects to replay button
- [ ] Test animations are smooth (60fps)
- [ ] Consider adding confetti on win (optional)

### Cross-Browser Testing
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari (if on Mac)
- [ ] Test in Edge
- [ ] Fix any browser-specific issues

### Code Quality
- [ ] Remove console.logs (or keep only error logs)
- [ ] Check for unused imports
- [ ] Verify all prop types are used correctly
- [ ] Add comments to complex logic
- [ ] Format code consistently

### Documentation 🆕 ENHANCED
- [ ] Update README.md with enhanced version:
  - [ ] Quick start guide
  - [ ] Complete setup instructions
  - [ ] 🆕 Detailed Telegram bot setup guide (3 methods for Chat ID)
  - [ ] Environment variables explanation
  - [ ] 🆕 Tech stack section
  - [ ] 🆕 Project structure overview
  - [ ] 🆕 Features list
  - [ ] Deployment instructions (Vercel + Netlify)
  - [ ] 🆕 Troubleshooting section (common issues)
  - [ ] 🆕 Development notes
  - [ ] 🆕 Links to documentation
- [ ] Verify `.env.example` is accurate
- [ ] 🆕 Add JSDoc comments to utility functions
- [ ] Add code comments where needed

### Build for Production
- [ ] Run `npm run build`
- [ ] Check `dist/` folder is created
- [ ] Test production build locally:
  - [ ] `npm run preview`
  - [ ] Test full game flow

### Deployment to Vercel
- [ ] Install Vercel CLI: `npm i -g vercel`
- [ ] Run `vercel` (follow prompts)
- [ ] Add environment variables in Vercel dashboard:
  - [ ] `VITE_TELEGRAM_BOT_TOKEN`
  - [ ] `VITE_TELEGRAM_CHAT_ID`
- [ ] Deploy to production: `vercel --prod`
- [ ] Test deployed version:
  - [ ] Play game on deployed URL
  - [ ] Verify Telegram notifications work
  - [ ] Test on real mobile device

**Session 5 Complete:** ✅ / ❌

---

## 🎯 FINAL CHECKLIST

### Functionality
- [ ] Player can make moves
- [ ] Computer responds intelligently
- [ ] Win detection works (all 8 combinations)
- [ ] Loss detection works (all 8 combinations)
- [ ] Draw detection works
- [ ] Promo code displays on win
- [ ] Telegram notification on win (with code)
- [ ] Telegram notification on loss
- [ ] Replay button works
- [ ] Multiple games in a row work

### UI/UX
- [ ] Visually appealing for target audience
- [ ] Responsive on mobile
- [ ] Smooth animations
- [ ] Clear visual feedback
- [ ] Easy to understand without instructions

### Technical
- [ ] No console errors
- [ ] No linter warnings
- [ ] Code is clean and commented
- [ ] Environment variables not committed
- [ ] README is complete and accurate

### Deployment
- [ ] Deployed to production
- [ ] Environment variables configured
- [ ] Production build tested
- [ ] Mobile tested on real device

---

## 📈 Progress Tracking

**Total Sessions:** 5
**Estimated Time:** 10-15 hours

- [ ] **Session 1:** Foundation (1-2 hours)
- [ ] **Session 2:** Game Logic (2-3 hours)
- [ ] **Session 3:** UI Components (3-4 hours)
- [ ] **Session 4:** Integration (2-3 hours)
- [ ] **Session 5:** Polish & Deploy (2-3 hours)

**Current Session:** ___________
**Hours Spent:** ___________
**Completion:** ___________% 

---

## 🐛 Known Issues / Bugs

_Document any issues found during implementation here_

---

## 💡 Future Enhancements

_Ideas for v2 (out of scope for current task):_

- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Player statistics tracking
- [ ] Leaderboard
- [ ] Multiple game themes
- [ ] Sound effects
- [ ] Multi-player mode (player vs player)
- [ ] Promo code redemption tracking
- [ ] Server-side validation
