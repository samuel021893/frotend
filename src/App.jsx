import { useState, useEffect, useCallback, useMemo } from 'react';
import './App.css';

export default function Triki() {
  // ========== ESTADOS DEL JUEGO ==========
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameMode, setGameMode] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  // Calculamos el ganador en cada render basándonos en el board actual
  const result = useMemo(() => calculateWinner(board), [board]);
  
  const winner = result ? result.winner : (board.every(cell => cell !== null) ? 'Draw' : null);
  const winningLine = result ? result.line : [];

  // ========== FUNCIÓN: MANEJAR CLICK EN CASILLA ==========
  const handleClick = useCallback((index) => {
    // Si ya hay alguien en la casilla o ya hay un ganador, no hacer nada
    if (board[index] || winner) return;

    const newBoard = [...board];
    const currentPlayer = isXNext ? 'X' : 'O';
    newBoard[index] = currentPlayer;
    
    setBoard(newBoard);
    setIsXNext(!isXNext);

    // Verificamos si este movimiento terminó el juego para actualizar puntajes
    const moveResult = calculateWinner(newBoard);
    if (moveResult) {
      setScores(prev => ({ ...prev, [moveResult.winner]: prev[moveResult.winner] + 1 }));
    } else if (newBoard.every(cell => cell !== null)) {
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }));
    }
  }, [board, isXNext, winner]);

  // ========== EFECTO: TURNO DE LA IA ==========
  useEffect(() => {
    // La IA juega si es su turno, el modo es PvC y no hay ganador aún
    if (gameMode === 'pvc' && !isXNext && !winner) {
      const timer = setTimeout(() => {
        const bestMove = getBestMove(board);
        if (bestMove !== -1) handleClick(bestMove);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isXNext, gameMode, winner, board, handleClick]);

  // ========== FUNCIONES DE NAVEGACIÓN ==========
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const resetAll = () => {
    resetGame();
    setScores({ X: 0, O: 0, draws: 0 });
    setGameMode(null);
  };

  // ========== PANTALLA: MENÚ DE SELECCIÓN ==========
  if (!gameMode) {
    return (
      <div className="game-container">
        <div className="game-background"></div>
        <div className="game-card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div className="menu-icon-container">
              <svg className="menu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
              </svg>
            </div>
            <h1 className="menu-title">Triki</h1>
            <p className="menu-subtitle">Selecciona el modo de juego</p>
          </div>
          
          <div className="menu-buttons">
            <button onClick={() => setGameMode('pvp')} className="menu-button">
              <span className="menu-button-content">
                <svg className="menu-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Jugador vs Jugador
              </span>
            </button>
            
            <button onClick={() => setGameMode('pvc')} className="menu-button ai-mode">
              <span className="menu-button-content">
                <svg className="menu-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Jugador vs Computadora
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ========== PANTALLA: JUEGO ==========
  return (
    <div className="game-container">
      <div className="game-background"></div>
      
      <div className="game-card" style={{ maxWidth: '42rem' }}>
        <div className="game-header">
          <button onClick={resetAll} className="back-button">
            <svg className="back-button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Menú
          </button>
          <h2 className="game-mode-title">
            {gameMode === 'pvp' ? 'Jugador vs Jugador' : 'vs Computadora'}
          </h2>
          <div style={{ width: '4rem' }}></div>
        </div>

        <div className="scoreboard">
          <div className="score-card">
            <div className="score-number">{scores.X}</div>
            <div className="score-label">Jugador X</div>
          </div>
          <div className="score-card draws">
            <div className="score-number">{scores.draws}</div>
            <div className="score-label">Empates</div>
          </div>
          <div className="score-card player-o">
            <div className="score-number">{scores.O}</div>
            <div className="score-label">Jugador O</div>
          </div>
        </div>

        <div className="game-status">
          {winner ? (
            <div className={`status-badge ${winner === 'Draw' ? 'draw' : winner === 'X' ? 'winner-x' : 'winner-o'}`}>
              {winner === 'Draw' ? '¡Empate!' : `¡Ganó ${winner}!`}
            </div>
          ) : (
            <div className="status-badge turn">
              Turno: <span className={`turn-player ${isXNext ? 'x' : 'o'}`}>{isXNext ? 'X' : 'O'}</span>
            </div>
          )}
        </div>

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              disabled={!!winner || (gameMode === 'pvc' && !isXNext)}
              className={`board-cell 
                ${winningLine.includes(index) && cell === 'X' ? 'winner-x' : ''}
                ${winningLine.includes(index) && cell === 'O' ? 'winner-o' : ''}
                ${cell === 'X' ? 'x' : cell === 'O' ? 'o' : 'empty'}
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        <div className="action-buttons">
          <button onClick={resetGame} className="reset-button">
            Nueva Partida
          </button>
        </div>
      </div>
    </div>
  );
}

// ========== FUNCIONES AUXILIARES (Fuera del componente) ==========

function calculateWinner(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let line of lines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return null;
}

function getBestMove(board) {
  let bestScore = -Infinity;
  let bestMove = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = 'O';
      let score = minimax(board, 0, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
  }
  return bestMove;
}

function minimax(board, depth, isMaximizing) {
  const res = calculateWinner(board);
  if (res?.winner === 'O') return 10 - depth;
  if (res?.winner === 'X') return depth - 10;
  if (board.every(cell => cell !== null)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'O';
        bestScore = Math.max(bestScore, minimax(board, depth + 1, false));
        board[i] = null;
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = 'X';
        bestScore = Math.min(bestScore, minimax(board, depth + 1, true));
        board[i] = null;
      }
    }
    return bestScore;
  }
}