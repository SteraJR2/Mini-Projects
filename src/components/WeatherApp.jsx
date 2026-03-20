import { useState } from "react";
const weatherAPI = import.meta.env.VITE_WEATHERAPI;

const WeatherApp = () => {
  const [cityToSearch, setCityToSearch] = useState("");
  const [displayData, setDisplayData] = useState(false);
  const [weatherData, setWeatherData] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  async function lookUpWeather(lat, lon) {
    try {
      const fetchedWeatherData = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${weatherAPI}`,
      );
      if (fetchedWeatherData.ok) {
        const res = await fetchedWeatherData.json();
        setWeatherData(res);
        setDisplayData(true);
      }
    } catch (error) {
      throw new Error(error);
    }
  }
  async function lookUpCoords() {
    try {
      const latlondata = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${cityToSearch}&appid=${weatherAPI}`,
      );
      const data = await latlondata.json();
      if (data.length === 0 || !cityToSearch) {
        setDisplayData(false);
        setErrorMessage("Enter a valid City!");
        return;
      }
      const lon = data[0].lon;
      const lat = data[0].lat;
      lookUpWeather(lat, lon);
    } catch (error) {
      throw new Error(error);
    }
  }
  return (
    <>
      <div className="weatherDiv">
        <p
          style={{
            marginBottom: 30,
            fontSize: "3rem",
            fontFamily: "Franklin Gothic Medium, san-serif",
          }}
        >
          Weather in:
        </p>
        <input
          style={{ fontSize: "1.2rem" }}
          type="text"
          placeholder="City"
          className="weatherAppInput"
          onChange={(e) => {
            setCityToSearch(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") lookUpCoords();
          }}
        />
        <button
          className="submitBtn"
          onClick={async () => {
            await lookUpCoords();
          }}
        >
          Submit
        </button>
        {!displayData && <h2>{errorMessage}</h2>}
        {displayData && (
          <>
            <br />
            <h2 style={{ marginBottom: 0, fontSize: "2rem" }}>
              {weatherData.name}
            </h2>

            <p>{weatherData.weather[0].main}</p>
            <p>{`Humidity: ${weatherData.main.humidity}%`}</p>

            <img
              style={{ marginBottom: 0 }}
              src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="weather picture"
            />

            <p>{(weatherData.main.temp - 273).toFixed(1) + " °C"}</p>
            <p>{`Feels like: ${(weatherData.main.feels_like - 273).toFixed(1)} °C`}</p>
          </>
        )}
      </div>
    </>
  );
};

export default WeatherApp;
