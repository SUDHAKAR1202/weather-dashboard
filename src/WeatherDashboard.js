import React, { useState, useEffect } from "react";
import "./WeatherDashboard.css";

const API_KEY = "9fe693107c3b7b7f1bc804b79839cc4c";



const WeatherDashboard = () => {
  const [city, setCity] = useState("Visakhapatnam");
  const [searchCity, setSearchCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if(!city) return;

    const fetchWeather = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}` 
            );

            if(!response.ok) {
                throw new Error("City not found!");
            }

            const data = await response.json();
            setWeather(data);
        } catch (err) {
            setError(err.message);
            setWeather(null);
        } finally {
            setLoading(false);
        }
    };
    fetchWeather();
},[city])



 return (
  <div className="container">
    <h2>🌤 Weather Dashboard</h2>

    <div className="input-box">
      <input
        type="text"
        placeholder="Enter city"
        value={searchCity}
        onChange={(e) => setSearchCity(e.target.value)}
      />
      <button onClick={() => setCity(searchCity)}>Search</button>
    </div>

    {loading && <p className="loading">Loading...</p>}
    {error && <p className="error">{error}</p>}

    {weather && (
      <div className="weather-card">
        <h3>{weather.name}</h3>
        <p className="temp">{weather.main.temp}°C</p>
        <p>{weather.weather[0].description}</p>

        <div className="details">
          <div>💧 {weather.main.humidity}%</div>
          <div>🌬 {weather.wind.speed} m/s</div>
        </div>
      </div>
    )}
  </div>
);
};

export default WeatherDashboard;