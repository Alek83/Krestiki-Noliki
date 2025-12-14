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
 * Get the best computer move using Smart Random algorithm
 * Strategy:
 * 1. Check if computer can win → Take winning move
 * 2. Check if player can win → Block that move
 * 3. If center (4) is empty → Take center
 * 4. Otherwise → Random available move
 * 
 * @param {Array} board - Current board state
 * @returns {number} - Best move index
 */
export function getComputerMove(board) {
  // 1. Check if computer can win
  const winningMove = findWinningMove(board, 'O');
  if (winningMove !== null) {
    return winningMove;
  }
  
  // 2. Check if need to block player
  const blockingMove = findBlockingMove(board);
  if (blockingMove !== null) {
    return blockingMove;
  }
  
  // 3. Take center if available
  if (board[4] === null) {
    return 4;
  }
  
  // 4. Random available move
  const availableMoves = getAvailableMoves(board);
  const randomIndex = Math.floor(Math.random() * availableMoves.length);
  return availableMoves[randomIndex];
}
