import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import 'react-responsive-modal/styles.css';
import happyCat from './assets/cat-happy.gif';
import angryCat from './assets/cat-stare-angry-cat.gif';
import { Modal } from 'react-responsive-modal';
import Login from './Login';
import Register from './Register';
import './App.css'

export default function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill('.'));
  const [open, setOpen] = useState(false);

  function handleLogin(username) {
    setUser(username);
  }

  function handleRegister(username/*, password? */) {
    setShowRegister(false);
    // optionally auto‑login
    setUser(username);
  }

  function handleLogout() {
    setUser(null);
    setSquares(Array(9).fill('.'));
    setXIsNext(true);
    setOpen(false);
  }

  if (!user) {
    // either show login or the register screen, full‑page
    return showRegister ? (
      <Register
        onRegister={handleRegister}
        onCancel={() => setShowRegister(false)}
      />
    ) : (
      <Login
        onLogin={handleLogin}
        onShowRegister={() => setShowRegister(true)}
      />
    );
  }

  function handleClick(i) {
    if (calculateWinner(squares) || squares[i] !== '.') {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }    
    setSquares(nextSquares);
    setXIsNext(!xIsNext);

    if (calculateWinner(nextSquares) || !nextSquares.includes('.')) {
      setOpen(true);
    }
  }

    const winner = calculateWinner(squares);
    const isDraw = !winner && !squares.includes('.');
    let status;

    if (winner) {
      status = '🎉 WINNER IS ' + winner + '! 🎉';
    } else if (isDraw) {
      status = '😐 It\'s a draw!';
    } else {
      status = 'Player ' + (xIsNext ? 'X' : 'O') + '\'s turn';
    }

  return (
      <div>
        <div className="header-with-logout">
          <div className="titl">Tic-Tac-Toe</div>
          <div className='right'>
            <div className="user-info">Welcome, <strong>{user}</strong>!</div>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
          
        </div>
        <div className='game'>
        <div className="status">{status}</div>
        <div className="board-row">
          <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
          <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
          <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div className="board-row">
          <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
          <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
          <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div className="board-row">
          <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
          <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
          <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
        </div>
        <div><button className='card' onClick={() => setSquares(Array(9).fill('.'))}>Reset Game</button></div>
        </div>

        <div>
          
          <Modal open={open} onClose={() => setOpen(false)} center classNames={{ modal: 'custom-modal', }}>
            <div style={{ textAlign: 'center' }}>
              <h2>{winner ? `🎉 ${winner} wins! 🎉` : "😐 It's a draw!"}</h2>
              
              <img 
                src={winner ? happyCat : angryCat} 
                alt={winner ? "Happy Cat" : "Angry Cat"} 
                style={{ width: '100%', maxWidth: '300px', borderRadius: '8px' }}
              />

            </div>
          </Modal>

        </div>
      </div>
  )
}

function Square({value, onSquareClick}) {
  return <button className="square" onClick={onSquareClick}>{value}</button>;
}

function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] !== '.' && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  }