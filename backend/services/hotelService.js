const berlin = require("../hotels/berlin.json");
const london = require("../hotels/london.json");
const paris = require("../hotels/paris.json");
const rome = require("../hotels/rome.json");
const madrid = require("../hotels/madrid.json");

const getHotels = async (city) => {

  city = city.toLowerCase();

  let hotels = [];

  switch (city) {

    case "berlin":
  hotels = berlin;
  break;

   case "london":
  hotels = london;
  break;

    case "paris":
      hotels = [
        ...paris.airbnbHotels,
        ...paris.bookingHotels,
        ...paris.hotelsComHotels
      ];
      break;

    case "rome":
      hotels = [
        ...rome.airbnbHotels,
        ...rome.bookingHotels,
        ...rome.hotelsComHotels
      ];
      break;

    case "madrid":
      hotels = [
        ...madrid.airbnbHotels,
        ...madrid.bookingHotels,
        ...madrid.hotelsComHotels
      ];
      break;

    default:
      return [];
  }

  console.log("Hotels Found:", hotels.length);

  return hotels.slice(0, 20);
};

module.exports = { getHotels };