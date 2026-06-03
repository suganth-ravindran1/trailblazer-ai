const { getHotels } = require("../services/hotelService");

const fetchHotels = async (req, res) => {
  const city = req.params.city;

  const hotels = await getHotels(city);

  console.log("First Hotel:", hotels[0]);

  res.json(hotels);
};

module.exports = { fetchHotels };