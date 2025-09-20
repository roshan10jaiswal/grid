import React, { useState, useEffect, useRef } from "react";
import { createPatternGrid, getGridDimensions, getCellNumber, animateRedCells } from "./pattern";

import "./App.css"; // optional extra styling (kept small)

const INITIAL_RED_CELLS = [17, 26, 35, 44, 53, 62, 71, 82, 93, 104, 115, 126, 137, 148, 159, 170, 179, 188];
const ANIMATION_SPEED = 500; // milliseconds

export default function App() {
  const { rows, cols } = getGridDimensions();
  const [redCellNumbers, setRedCellNumbers] = useState(INITIAL_RED_CELLS);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  const grid = createPatternGrid(redCellNumbers);

  // Animation effect
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setRedCellNumbers(prevRedCells => animateRedCells(prevRedCells));
      }, ANIMATION_SPEED);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setRedCellNumbers(INITIAL_RED_CELLS);
  };

  return (
    <div className="app-root">
      <header className="header">
        <h1>Grid Pattern — Animated Red Cells</h1>
      </header>

      <section className="controls">
        <div className="control-row">
          <button
            className={`btn ${isPlaying ? 'warning' : 'primary'}`}
            onClick={handlePlayPause}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          
          <button
            className="btn"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </section>

      <main className="grid-area" aria-label="grid">
        <Grid rows={rows} cols={cols} grid={grid} />
      </main>

      <footer className="footer">
        <small>
          Pattern: {cols} × {rows} (numbers 1-{rows * cols}) | 
          Red cells: {redCellNumbers.length} | 
          Status: {isPlaying ? 'Playing' : 'Paused'}
        </small>
      </footer>
    </div>
  );
}

/* Grid component inline for simplicity — purely presentational */
function Grid({ rows, cols, grid }) {
  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, 18px)`,
        gridTemplateRows: `repeat(${rows}, 18px)`
      }}
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const color = grid?.[r]?.[c] || 'black';
          const number = getCellNumber(r, c);
          return (
            <div
              key={`${r}-${c}`}
              className={`cell ${color}`}
              title={`Number: ${number}, Position: (${r}, ${c})`}
            >
              {number}
            </div>
          );
        })
      )}
    </div>
  );
}