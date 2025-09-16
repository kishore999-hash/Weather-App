import { useState } from 'react';

function App() {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState('');

    const getWeather = async () => {
      try {
        const response = await fetch(`http://localhost:9999/weather/${city}`);
        if (!response.ok) {
          throw new Error('City not found or server error');
        }
        const data = await response.json();
        setWeather(data);
        setError('');
      } catch (error) {
        setError(error.message);
        setWeather(null);
      }
    };

    return (
        <div>
            <h1>Weather App</h1>
            <input
                type="text"
                placeholder="Enter city"
                onChange={(e) => setCity(e.target.value)}
            />
            <button onClick={getWeather}>Get Weather</button>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {weather && !error && (
                <div>
                    <h3>{weather.name}</h3>
                    <p>Temperature: {weather.main.temp}°C</p>
                    <p>Weather: {weather.weather[0].description}</p>
                </div>
            )}
        </div>
    );
}

export default App;
