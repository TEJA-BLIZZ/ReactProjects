import React, { Component } from 'react';
import './css/Page1.css';
import axios from 'axios';

export default class Page1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null,
      loading: false,
      error: null,
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    this.setState({ loading: true, error: null });
    const apiKey = '5abba5cdeaf3ae43c39bb2513b5732b4';
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric`)
      .then((res) => {
        this.setState({ weather: res.data, loading: false });
      })
      .catch((err) => {
        this.setState({ error: 'Could not fetch weather data. Please check the city name and your API key.', loading: false });
        console.error("Error fetching weather data:", err);
      });
  };

  render() {
    const { weather, loading, error } = this.state;

    return (
      <div className="weather-app-container">
        <h1>Weather App</h1>
        <div className="cards-container">
          <div className="card search-card">
            <h2>Search</h2>
            <input type="text" placeholder="Enter City" onChange={this.handleChange} />
            <button onClick={this.getWeather} disabled={loading}>
              {loading ? 'Loading...' : 'Get Weather'}
            </button>
            {error && <p className="error-message">{error}</p>}
          </div>
          <div className="card output-card">
            <h2>Weather Information</h2>
            {weather && !error && (
              <div className="weather-info">
                <h3>{weather.name}</h3>
                <p>Temperature: {weather.main.temp}°C</p>
                <p>Description: {weather.weather[0].description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}