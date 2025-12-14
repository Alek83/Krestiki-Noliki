/**
 * Game Logic Utilities for Tic-Tac-Toe
 * Handles win/draw detection and available moves
 */

// All 8 possible winning combinations
export const WINNING_COMBINATIONS = [
  [0, 1, 2], // Row 1
  [3, 4, 5], // Row 2
  [6, 7, 8], // Row 3
  [0, 3, 6], // Column 1
  [1, 4, 7], // Column 2
  [2, 5, 8], // Column 3
  [0, 4, 8], // Diagonal \
  [2, 4, 6]  // Diagonal /
];

/**
 * Check if a player has won the game
 * @param {Array} board - Current board state (9 elements)
 * @param {string} player - Player mark ('X' or 'O')
 * @returns {boolean} - True if player has won
 */
export function checkWinner(board, player) {
  return WINNING_COMBINATIONS.some(combination =>
    combination.every(index => board[index] === player)
  );
}

/**
 * Check if the game is a draw (board full, no winner)
 * @param {Array} board - Current board state
 * @returns {boolean} - True if draw
 */
export function checkDraw(board) {
  // Draw if all cells filled and no winner
  return board.every(cell => cell !== null);
}

/**
 * Get all available (empty) cell indices
 * @param {Array} board - Current board state
 * @returns {Array<number>} - Array of available cell indices
 */
export function getAvailableMoves(board) {
  return board
    .map((cell, index) => cell === null ? index : null)
    .filter(index => index !== null);
}

/**
 * Check if a move is valid
 * @param {Array} board - Current board state
 * @param {number} index - Cell index to check
 * @returns {boolean} - True if move is valid
 */
export function isValidMove(board, index) {
  return index >= 0 && index <= 8 && board[index] === null;
}
