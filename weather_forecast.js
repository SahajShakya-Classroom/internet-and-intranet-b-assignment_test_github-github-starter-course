const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;
const API_KEY = "b8c243564f7f825f14e779f41964e17b"; // Your OpenWeatherMap key

// Home route
app.get("/", (req, res) => {
  res.send({
    message: "Weather API is running",
    example: "/weather?city=Kathmandu"
  });
});

// Weather route
app.get("/weather", async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).send({ error: "City is required" });

  try {
    const { data } = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast`,
      { params: { q: city, units: "metric", appid: API_KEY } }
    );

    const forecast = data.list.slice(0, 5).map(f => ({
      date_time: f.dt_txt,
      temp: f.main.temp,
      weather: f.weather[0].description
    }));

    res.send({
      city: data.city.name,
      country: data.city.country,
      forecast
    });
  } catch (err) {
    console.error("Weather API error:", err.response?.data || err.message);
    res.status(500).send({
      error: "Unable to fetch weather data",
      details: err.response?.data || err.message
    });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
