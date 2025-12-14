/**
 * Computer AI for Tic-Tac-Toe
 * Smart Random algorithm: Check win → Block → Center → Random
 */

import { WINNING_COMBINATIONS, getAvailableMoves } from './gameLogic.js';

/**
 * Find a winning move for the given player
 * @param {Array} board - Current board state
 * @param {string} player - Player mark ('X' or 'O')
 * @returns {number|null} - Winning move index or null
 */
function findWinningMove(board, player) {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    const cells = [board[a], board[b], board[c]];
    
    // Check if 2 cells have player mark and 1 is empty
    const playerCount = cells.filter(cell => cell === player).length;
    const emptyCount = cells.filter(cell => cell === null).length;
    
    if (playerCount === 2 && emptyCount === 1) {
      // Return the empty cell index
      if (board[a] === null) return a;
      if (board[b] === null) return b;
      if (board[c] === null) return c;
    }
  }
  
  return null;
}

/**
 * Find a move to block player's win
 * @param {Array} board - Current board state
 * @returns {number|null} - Blocking move index or null
 */
function findBlockingMove(board) {
  // Block player (X) from winning
  return findWinningMove(board, 'X');
}

/**
 * Get computer move using Easy Random algorithm
 * Strategy (EASIER VERSION):
 * 1. Check if computer can win → Take winning move (70% chance)
 * 2. If center (4) is empty → Take center (50% chance)
 * 3. Otherwise → Random available move
 * 
 * NOTE: Computer does NOT block player's winning moves anymore!
 * This makes the game much easier to win.
 * 
 * @param {Array} board - Current board state
 * @returns {number} - Best move index
 */
export function getComputerMove(board) {
  const availableMoves = getAvailableMoves(board);
  
  // 1. Check if computer can win (but only 70% of the time)
  const winningMove = findWinningMove(board, 'O');
  if (winningMove !== null && Math.random() < 0.7) {
    console.log('Computer takes winning move (70% chance)');
    return winningMove;
  }
  
  // 2. REMOVED: Blocking logic (was here - made game too hard)
  // This is the main change - computer won't block player anymore!
  
  // 3. Take center if available (but only 50% of the time)
  if (board[4] === null && Math.random() < 0.5) {
    console.log('Computer takes center (50% chance)');
    return 4;
  }
  
  // 4. Random available move (most common now)
  const randomIndex = Math.floor(Math.random() * availableMoves.length);
  console.log('Computer makes random move');
  return availableMoves[randomIndex];
}
