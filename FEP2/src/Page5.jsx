import React, { Component } from 'react'
import './CSS/Page5.css'


export default class Page5 extends Component {
    constructor() {
    super();
    this.state = {index: 0, slideCount: 3};
    this.autoSlide = this.autoSlide.bind(this);
  }
  componentDidMount() {
    this.interval = setInterval(this.autoSlide, 3000);
  }
  autoSlide() {
  let nextIndex = (this.state.index + 1) % this.state.slideCount;
  this.setState({ index: nextIndex });
}
  render() {
    const {index} = this.state;
    return (
      <>
        <header className="page5-header">Header</header>
        <section className="page5-section">
            <div className='slider'>
                <div className='slides'
  style={{ transform: `translateX(-${this.state.index * 100}%)`, transition: 'transform 0.5s' }}
>
  <div className='slide'><img src="./FEP2/images/benelli.jpg" alt="Slide 1" /></div>
  <div className='slide'><img src="./FEP2/images/harleydavidson.jpg" alt="Slide 2" /></div>
  <div className='slide'><img src="./FEP2/images/triumph.jpg" alt="Slide 3" /></div>
</div>

            </div>

        </section>
        <footer className="page5-footer">Footer</footer>
      </>
    )
  }
}