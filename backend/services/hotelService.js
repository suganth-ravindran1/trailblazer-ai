const berlin = require("../hotels/berlin.json");
const london = require("../hotels/london.json");
const paris = require("../hotels/paris.json");
const rome = require("../hotels/rome.json");
const madrid = require("../hotels/madrid.json");
const dubai = require("../hotels/dubai.json");
const bangkok = require("../hotels/bangkok.json");
const kerala = require("../hotels/kerala.json");
const kashmir = require("../hotels/kashmir.json");
const manali = require("../hotels/manali.json");
const singapore = require("../hotels/singapore.json");
const tokyo = require("../hotels/tokyo.json");
const bali = require("../hotels/bali.json");
const vietnam = require("../hotels/vietnam.json");
const malaysia = require("../hotels/malaysia.json");

const getHotels = async (city) => {

  city = city.toLowerCase();

  let hotels = [];

  switch (city) {

    case "berlin":
  hotels = berlin;
  break;

  case "kashmir":
  hotels = kashmir;
  break;

  case "malaysia":
case "kuala lumpur":
  hotels = malaysia;
  break;

 case "tokyo":
case "japan":
  hotels = tokyo;
  break;

case "bangkok":
case "thailand":
  hotels = bangkok;
  break;

case "bali":
case "indonesia":
  hotels = bali;
  break;

case "hanoi":
case "vietnam":
case "saigon":
case "ho chi minh city":
  hotels = vietnam;
  break;

  case "singapore":
  hotels = singapore;
  break;

   case "london":
  hotels = london;
  break;

  case "kerala":
  hotels = kerala;
  break;

   case "paris":
  hotels = paris;
  break;

   case "rome":
  hotels = rome;
  break;

  case "dubai":
  case "uae":
  case "united arab emirates":
  hotels = dubai;
  break;

    case "madrid":
  hotels = madrid;
  break;

    default:
      return [];
  }

  console.log("Hotels Found:", hotels.length);

  return hotels.slice(0, 20);
};

module.exports = { getHotels };