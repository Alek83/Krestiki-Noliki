/**
 * Main App Component
 * Uses Context7 optimizations: useGameState hook + useCallback
 */

import { useGameState } from './hooks/useGameState.js';
import GameBoard from './components/GameBoard/GameBoard.jsx';
import StatusDisplay from './components/StatusDisplay/StatusDisplay.jsx';
import GameResultModal from './components/GameResultModal/GameResultModal.jsx';
// import TelegramTest from './components/TelegramTest/TelegramTest.jsx'; // Disabled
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
      
      {/* Unified modal for game results */}
      <GameResultModal 
        gameStatus={gameStatus}
        promoCode={promoCode}
        onReplay={resetGame}
      />
      
      {/* Development only - Disabled for clean UI */}
      {/* <TelegramTest /> */}
    </div>
  );
}

export default App;
