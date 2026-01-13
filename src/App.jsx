import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import ratImg from './assets/rat.png';
import butterImg from './assets/butter.png';

// 15x15 Maze
// 0 = Path, 1 = Wall
const INITIAL_MAZE = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

const App = () => {
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 });
  const [hasWon, setHasWon] = useState(false);

  // Goal Position
  const GOAL_POS = { x: 13, y: 13 };

  const handleKeyDown = useCallback((e) => {
    if (hasWon) return;

    let newX = playerPos.x;
    let newY = playerPos.y;

    if (e.key === 'ArrowUp' || e.key === 'w') newY--;
    if (e.key === 'ArrowDown' || e.key === 's') newY++;
    if (e.key === 'ArrowLeft' || e.key === 'a') newX--;
    if (e.key === 'ArrowRight' || e.key === 'd') newX++;

    // Collision Check
    if (
      newY >= 0 && newY < INITIAL_MAZE.length &&
      newX >= 0 && newX < INITIAL_MAZE[0].length &&
      INITIAL_MAZE[newY][newX] === 0
    ) {
      setPlayerPos({ x: newX, y: newY });
    }
  }, [playerPos, hasWon]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (playerPos.x === GOAL_POS.x && playerPos.y === GOAL_POS.y) {
      setHasWon(true);
    }
  }, [playerPos]);

  const resetGame = () => {
    setPlayerPos({ x: 1, y: 1 });
    setHasWon(false);
  };

  return (
    <div className="App">
      <h1 className="title">Rat in a Maze</h1>

      <div className="game-area">
        <div
          className="maze-grid"
          style={{
            gridTemplateColumns: `repeat(${INITIAL_MAZE[0].length}, 30px)`
          }}
        >
          {INITIAL_MAZE.map((row, y) => (
            row.map((cell, x) => {
              const isPlayer = playerPos.x === x && playerPos.y === y;
              const isGoal = GOAL_POS.x === x && GOAL_POS.y === y;

              return (
                <div key={`${x}-${y}`} className={`cell ${cell === 1 ? 'wall' : ''}`} style={{ width: '30px', height: '30px' }}>
                  {isGoal && !hasWon && <img src={butterImg} alt="Butter" className="sprite" />}
                  {isPlayer && <img src={ratImg} alt="Rat" className="sprite" />}
                  {isGoal && hasWon && <span style={{ fontSize: '20px' }}>❤️</span>}
                </div>
              );
            })
          ))}
        </div>

        {hasWon && (
          <div className="win-message">
            <p>YUMMY! YOU FOUND THE BUTTER!</p>
            <button onClick={resetGame}>PLAY AGAIN</button>
          </div>
        )}

        {!hasWon && (
          <p className="controls-info">Use Arrow Keys or WASD to move</p>
        )}
      </div>
    </div>
  );
};

export default App;
