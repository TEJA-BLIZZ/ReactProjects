import React, { Component } from 'react'
import './css/Page6.css' // Use lowercase 'css' if that's your folder name

export default class Page6 extends Component {
  render() {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#f0f0f0',
      }}>
        <header className="page6-header">Motorcycle Collection</header>
        <section className="page6-section">
          <div className='card'>
            <img src="/FEP2/images/ducati.jpg" alt="Ducati Motorcycle" />
            <h2>Ducati</h2>
          </div>
          <div className='card'>
            <img src="/FEP2/images/bmw.jpg" alt="BMW Motorcycle" />
            <h2>BMW</h2>
          </div>
          <div className='card'>
            <img src="/FEP2/images/triumph.jpg" alt="Triumph Motorcycle" />
            <h2>Triumph</h2>
          </div>
        </section>
        <footer className="page6-footer" style={{ marginTop: 'auto' }}>© 2025 Motorcycle Collection</footer>
      </div>
    )
  }
}