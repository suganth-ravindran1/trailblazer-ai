const { getWeather } = require("../services/weatherService");

const fetchWeather = async (req, res) => {
  try {
    const { lat, lng } = req.query;

    const weather = await getWeather(lat, lng);

    res.json(weather);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Weather fetch failed"
    });
  }
};

module.exports = { fetchWeather };