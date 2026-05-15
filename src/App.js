import React, { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const getWeather = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_API_KEY}&units=metric`
      );
      const data = await response.json();
      if (data.cod !== 200) {
        setWeather({ error: data.message });
      } else {
        setWeather({
          city: data.name,
          temperature: data.main.temp,
          description: data.weather[0].description,
        });
      }
    } catch (error) {
      setWeather({ error: 'Failed to fetch weather data' });
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Weather Search</h1>
      <form onSubmit={getWeather}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          required
        />
        <button type="submit">Get Weather</button>
      </form>

      {weather && (
        <div style={{ marginTop: '20px' }}>
          {weather.error ? (
            <p>Error: {weather.error}</p>
          ) : (
            <>
              <h2>{weather.city}</h2>
              <p>Temperature: {weather.temperature}°C</p>
              <p>Description: {weather.description}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
