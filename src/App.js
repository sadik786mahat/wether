import './App.css';
import React from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import img from './weather.png';
import '@fortawesome/fontawesome-free/css/all.min.css';

function App() {

const [city, setCity] = React.useState('');
const [weather, setWeather] = React.useState('');
const [iconUrl, setIconUrl] = React.useState('');
const [des, setDes] = React.useState('');
const [condition, setCondition] = React.useState('');

const API_KEY = 'c376c53330e7370a2292041e04825657'; // Replace with your actual API key
const fetchWeather = async () => {
  
  if (!city) {
    alert("Please enter a city name, then click 'Get Weather'");
    return;
  }

  try {
    
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
    setWeather(response.data);
    console.log(response.data);

    const iconCode = response.data.weather[0]?.icon;
    setIconUrl(`https://openweathermap.org/img/wn/${iconCode}@4x.png`);

    const description = response.data.weather[0]?.description;
    setDes(description.charAt(0).toUpperCase() + description.slice(1));

    const weatherCondition = response.data.weather[0]?.main;
    setCondition(weatherCondition.charAt(0).toUpperCase() + weatherCondition.slice(1));

  } catch (error) {
    console.error("Error fetching weather data:", error);
    setWeather(null);
  }
    
  
}

  return (
    <div className="App">
      <div className="App-header">
         <div>
          <span>
            <img src={img} alt="Weather Icon" width={100} />
          </span>
          <h1>Weather Application</h1>
         </div> 
        {/* <p className='mb-3'>Developed By : Mahammedsadik Mahat</p> */}
        <input type="text" placeholder="Enter city name" value={city}  onChange={(e) => setCity(e.target.value)} required/>
        <button onClick={fetchWeather}>Get Weather</button>
      </div>
  
      <div className="weather-container">
        {iconUrl && <img src={iconUrl} alt="Weather icon" />}
        {weather.main?.temp !== undefined ? (
          <h3 className="weather-temp">
            <span className='weather-temp-no'>{parseInt(weather.main.temp)}</span>°C
          </h3>
        ) : null}
        <h2 className="weather-city">{weather?.name}</h2>
        <p className='m-0'>Outfit Suggestion for : 
          {condition.includes('Clear') && <span className="weather-outfit"> Sunny - Sunglasses Suggested</span>}
          {condition.includes('Clouds') && <span className="weather-outfit"> Cloudy - Wear a Jacket </span>}
          {condition.includes('Rain') && <span className="weather-outfit"> Rainy - Take an Umbrella</span>}
        </p>
      </div>

      <div className="weather-info">
        <div className='cart'>
          <i className='fas fa-cloud-sun-rain'></i>
          <h2>Weather</h2>
          <p>Temp: {weather?.main?.temp}°C </p>
          <p>Desc: {des}</p>
        </div>
        <div className='cart'>
          <i className='fas fa-map'></i>
          <h2>Location</h2>
          <p>City: {weather?.name}</p>
          <p>Country: {weather?.sys?.country}</p>
        </div>
        <div className='cart'>
          <i className='fas fa-water'></i>
          <h2>Humidity</h2>
          <p>Humidity: {weather?.main?.humidity} % </p>
          <p>Sea Level: {weather?.main?.sea_level} </p>
        </div>
        <div className='cart'>
          <i className='fas fa-wind'></i>
          <h2>Windspeed</h2>
          <p>Windspeed: {weather?.wind?.speed}</p>
          <p>Wind Deg: {weather?.wind?.deg} </p>
        </div>
    </div>
    <div className="weather-gallary row container">
      <h2>Weather seasons</h2>
      <div className="weather-gallary-item col-md-4 col-sm-12 mb-3">
         <img src="https://wallpapers.com/images/high/tropical-sunny-weather-season-taeuvh0y9tfvzbon.webp" alt="Weather Image"/>
         <h4 className='mt-2'>Sunny</h4>
      </div>
      <div className="weather-gallary-item col-md-4 col-sm-12 mb-3">
         <img src="https://wallpapers.com/images/high/panoramic-desktop-1920-x-1200-8lq7av3nnak1jra4.webp" alt="Weather Image"/>
         <h4 className='mt-2'>Cloudy</h4>
      </div>
      <div className="weather-gallary-item col-md-4 col-sm-12 mb-3">
         <img src="https://wallpapers.com/images/high/enchanting-rainy-evening-with-festoon-lights-on-wood-gpuzy87fosp06nnm.webp" alt="Weather Image"/>
         <h4 className='mt-2'>Rainy</h4>
      </div>
      
    </div>
    
    <div className="footer">
      <p className='m-0'>Weather App © 2025 All Rights Reserved | Developed By : Mahammedsadik Mahat</p>
    </div>
    </div>
  );
}

export default App;
