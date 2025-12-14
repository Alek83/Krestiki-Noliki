/**
 * Custom Hook: useGameState
 * Encapsulates all game logic and state management
 * Context7 Best Practice - cleaner component code
 */

import { useState, useCallback } from 'react';
import { checkWinner, checkDraw } from '../utils/gameLogic.js';
import { getComputerMove } from '../utils/computerAI.js';
import { generatePromoCode } from '../utils/promoCodeGenerator.js';
import { sendTelegramMessage } from '../utils/telegramNotifier.js';

export function useGameState() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X'); // X = Player, O = Computer
  const [gameStatus, setGameStatus] = useState('playing'); // playing, won, lost, draw
  const [promoCode, setPromoCode] = useState(null);
  const [isComputerThinking, setIsComputerThinking] = useState(false);
  
  /**
   * Handle player move
   * useCallback ensures stable function reference for performance
   */
  const handlePlayerMove = useCallback((index) => {
    // Validation
    if (gameStatus !== 'playing') {
      console.log('Game already over');
      return;
    }
    if (board[index] !== null) {
      console.log('Cell already occupied');
      return;
    }
    if (currentPlayer !== 'X') {
      console.log('Wait for computer turn');
      return;
    }
    
    console.log(`Player move: cell ${index}`);
    
    // Make player move
    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    
    // Check player win
    if (checkWinner(newBoard, 'X')) {
      console.log('🎉 Player wins!');
      const code = generatePromoCode();
      setPromoCode(code);
      setGameStatus('won');
      sendTelegramMessage(`Победа! Промокод выдан: ${code}`);
      return;
    }
    
    // Check draw
    if (checkDraw(newBoard)) {
      console.log('Draw game');
      setGameStatus('draw');
      return;
    }
    
    // Computer's turn
    setCurrentPlayer('O');
    setIsComputerThinking(true);
    
    // Brief delay to simulate thinking
    setTimeout(() => {
      const computerIndex = getComputerMove(newBoard);
      console.log(`Computer move: cell ${computerIndex}`);
      
      const boardAfterComputer = [...newBoard];
      boardAfterComputer[computerIndex] = 'O';
      setBoard(boardAfterComputer);
      setIsComputerThinking(false);
      
      // Check computer win
      if (checkWinner(boardAfterComputer, 'O')) {
        console.log('💻 Computer wins!');
        setGameStatus('lost');
        sendTelegramMessage('Проигрыш');
        return;
      }
      
      // Check draw
      if (checkDraw(boardAfterComputer)) {
        console.log('Draw game');
        setGameStatus('draw');
        return;
      }
      
      // Back to player's turn
      setCurrentPlayer('X');
    }, 500); // 500ms delay for better UX
  }, [board, currentPlayer, gameStatus]);
  
  /**
   * Reset game to initial state
   * useCallback for stable reference
   */
  const resetGame = useCallback(() => {
    console.log('🔄 Resetting game');
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setGameStatus('playing');
    setPromoCode(null);
    setIsComputerThinking(false);
  }, []);
  
  return {
    // State
    board,
    currentPlayer,
    gameStatus,
    promoCode,
    isComputerThinking,
    
    // Actions
    handlePlayerMove,
    resetGame
  };
}
