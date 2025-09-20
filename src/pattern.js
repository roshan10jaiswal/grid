

/**
 * pattern.js
 * Static pattern data matching the exact image shown with animation support.
 *
 * Grid representation:
 * - 2D array: grid[row][col] -> 'green' | 'red' | 'blue' | 'black'
 * - Grid is 20 rows × 10 columns (numbers 1-200)
 */

const ROWS = 20;
const COLS = 10;

// Define the exact pattern from the image
// Red cells: 17, 26, 35, 44, 53, 62, 71, 82, 93, 104, 115, 126, 137, 148, 159, 170, 179, 188
const INITIAL_RED_CELLS = [17, 26, 35, 44, 53, 62, 71, 82, 93, 104, 115, 126, 137, 148, 159, 170, 179, 188];

// Blue cells: 12, 23, 34, 45, 55, 64, 73, 78, 89, 98, 107, 116, 125, 134, 143, 152, 163, 174, 177, 185
const BLUE_CELLS = new Set([12, 23, 34, 45, 55, 64, 73, 78, 89, 98, 107, 116, 125, 134, 143, 152, 163, 174, 177, 185]);

/**
 * Convert number to row/col coordinates
 */
function numberToCoords(number) {
  const r = Math.floor((number - 1) / COLS);
  const c = (number - 1) % COLS;
  return { r, c };
}

/**
 * Convert row/col coordinates to number
 */
function coordsToNumber(r, c) {
  return r * COLS + c + 1;
}

/**
 * Get all adjacent positions for a given position
 */
function getAdjacentPositions(r, c) {
  const positions = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue; // Skip the cell itself
      const nr = r + dr;
      const nc = c + dc;
      // Skip positions outside the grid or in green rows
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && nr !== 0 && nr !== ROWS - 1) {
        positions.push({ r: nr, c: nc });
      }
    }
  }
  return positions;
}

/**
 * Create the pattern grid with animated red cells
 */
export function createPatternGrid(redCellNumbers = INITIAL_RED_CELLS) {
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill('black'));
  
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const number = coordsToNumber(r, c);
      
      // Top row (1-10) and bottom row (191-200) are green
      if (r === 0 || r === ROWS - 1) {
        grid[r][c] = 'green';
      }
      // Red cells (animated positions)
      else if (redCellNumbers.includes(number)) {
        grid[r][c] = 'red';
      }
      // Blue cells
      else if (BLUE_CELLS.has(number)) {
        grid[r][c] = 'blue';
      }
      // Everything else is black
      else {
        grid[r][c] = 'black';
      }
    }
  }
  
  return grid;
}

/**
 * Move red cells down and recreate the original zig-zag pattern shape
 */
export function animateRedCells(currentRedCells) {
  const newRedCells = new Set();
  
  // Move existing red cells down
  for (const cellNumber of currentRedCells) {
    const { r, c } = numberToCoords(cellNumber);
    
    // Calculate bottom position (row + 1, same column)
    const bottomR = r + 1;
    const bottomC = c;
    
    // Check if bottom position is valid (within bounds and not in green rows)
    if (bottomR >= 0 && bottomR < ROWS && 
        bottomC >= 0 && bottomC < COLS && 
        bottomR !== 0 && bottomR !== ROWS - 1) {
      
      const newNumber = coordsToNumber(bottomR, bottomC);
      // Move to bottom position regardless of what color is there
      newRedCells.add(newNumber);
    }
    // If bottom position is invalid (out of bounds or in green row), the cell disappears
    // Don't add it to newRedCells, so it gets removed
  }
  
  // Recreate the original pattern shape at the top
  // Check if we need to spawn new red cells to maintain the original pattern
  const originalTopPattern = INITIAL_RED_CELLS.filter(num => {
    const { r } = numberToCoords(num);
    return r === 1; // Only the cells in row 1 (second row)
  });
  
  // Spawn red cells at the original pattern positions in row 1 if they're not already there
  for (const cellNumber of originalTopPattern) {
    if (!newRedCells.has(cellNumber)) {
      // Check if the cell below (row 2) is empty to allow the pattern to flow
      const { r, c } = numberToCoords(cellNumber);
      const cellBelowNumber = coordsToNumber(r + 1, c);
      if (!newRedCells.has(cellBelowNumber)) {
        newRedCells.add(cellNumber);
      }
    }
  }
  
  return Array.from(newRedCells);
}

/**
 * Get grid dimensions.
 */
export function getGridDimensions() {
  return { rows: ROWS, cols: COLS };
}

/**
 * Get the number for a cell at position (row, col).
 */
export function getCellNumber(row, col) {
  return row * COLS + col + 1;
}