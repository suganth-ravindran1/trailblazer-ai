const axios = require("axios");

const getWeather = async (latitude, longitude) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

  const response = await axios.get(url);

  return response.data.current;
};

module.exports = { getWeather };