/**
 * Main App Component
 * Uses Context7 optimizations: useGameState hook + useCallback
 */

import { useGameState } from './hooks/useGameState.js';
import GameBoard from './components/GameBoard/GameBoard.jsx';
import StatusDisplay from './components/StatusDisplay/StatusDisplay.jsx';
import PromoCodeDisplay from './components/PromoCodeDisplay/PromoCodeDisplay.jsx';
import ReplayButton from './components/ReplayButton/ReplayButton.jsx';
import TelegramTest from './components/TelegramTest/TelegramTest.jsx';
import './styles/theme.css';

function App() {
  const { 
    board, 
    currentPlayer,
    gameStatus, 
    promoCode, 
    isComputerThinking,
    handlePlayerMove, 
    resetGame 
  } = useGameState();
  
  return (
    <div className="app">
      <div className="header">
        <h1>Крестики-Нолики</h1>
        <p className="subtitle">✨ Игра против компьютера ✨</p>
      </div>
      
      <StatusDisplay 
        gameStatus={gameStatus}
        currentPlayer={currentPlayer}
        isComputerThinking={isComputerThinking}
      />
      
      <GameBoard
        board={board}
        onCellClick={handlePlayerMove}
        gameStatus={gameStatus}
        isComputerThinking={isComputerThinking}
      />
      
      <PromoCodeDisplay promoCode={promoCode} />
      
      <ReplayButton 
        onClick={resetGame}
        gameStatus={gameStatus}
      />
      
      {/* Development only - remove before production */}
      <TelegramTest />
    </div>
  );
}

export default App;
