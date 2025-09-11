import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <div>
        <a href="https://vite.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 style={{
        background: 'linear-gradient(45deg, #667eea, #764ba2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontSize: '3rem',
        fontWeight: '700',
        marginBottom: '2rem',
        textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
      }}>
        Welcome to S201
      </h1>
      <div className="card">
        <h2 style={{ marginBottom: '1rem', color: '#333' }}>Interactive Demo</h2>
        <button onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </button>
        <p style={{ marginTop: '1rem', color: '#666' }}>
          Edit <code style={{
            background: 'rgba(102, 126, 234, 0.1)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '0.9em'
          }}>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        🚀 Built with Vite + React - Experience the power of modern web development!
      </p>
    </div>
  )
}

export default App