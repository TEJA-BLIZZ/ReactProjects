import { useState } from 'react'
import './App.css'
import { Link } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  const pages = [
    { name: 'Page 1', path: '/page1', image: '/FEP2/images/naruto.jpg' },
    { name: 'Page 2', path: '/page2', image: '/FEP2/images/sasuke.jpg' },
    { name: 'Page 3', path: '/page3', image: '/FEP2/images/kakashi.jpg' },
    { name: 'Page 4', path: '/page4', image: '/FEP2/images/itachi.jpg' },
    { name: 'Page 5', path: '/page5', image: '/FEP2/images/pain.jpg' },
    { name: 'Page 6', path: '/page6', image: '/FEP2/images/madara.jpg' },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '40px',
        color: 'white',
        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '15px',
          background: 'rgba(255, 255, 255, 0.1)',
          padding: '20px',
          borderRadius: '15px',
          backdropFilter: 'blur(10px)',
          display: 'inline-block'
        }}>Welcome to Frontend Class in KLU</h1>
        <h2 style={{
          fontSize: '1.8rem',
          marginBottom: '15px',
          fontWeight: '500'
        }}>Today's topic is introduction to react</h2>
        <h3 style={{
          fontSize: '1.3rem',
          fontWeight: '400',
          opacity: '0.9'
        }}>Today's date is 23-07-2025</h3>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        marginTop: '32px',
        padding: '0 20px'
      }}>
        {pages.map(page => (
          <div key={page.path} style={{
            border: 'none',
            borderRadius: '15px',
            padding: '0',
            textAlign: 'center',
            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
            overflow: 'hidden',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            aspectRatio: '4/5',
            display: 'flex',
            flexDirection: 'column',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-10px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.25)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
          }}
          >
            <div style={{
              flex: '1',
              overflow: 'hidden',
              position: 'relative'
            }}>
              <img
                src={page.image}
                alt={page.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div style={{
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                backgroundColor: '#f8f9fa',
                color: '#6c757d',
                fontSize: '14px'
              }}>
                Image not found
              </div>
            </div>
            <div style={{
              padding: '20px',
              backgroundColor: 'white'
            }}>
              <h2 style={{
                margin: '0 0 16px 0',
                fontSize: '1.3rem',
                color: '#333',
                fontWeight: '600'
              }}>{page.name}</h2>
              <Link to={page.path} style={{
                display: 'inline-block',
                padding: '12px 24px',
                backgroundColor: '#4facfe',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(79, 172, 254, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#00f2fe';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0, 242, 254, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#4facfe';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(79, 172, 254, 0.3)';
              }}
              >Go to {page.name}</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App