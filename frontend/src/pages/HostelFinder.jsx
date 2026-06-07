import React, { useState } from "react";
import api from "../services/api";

const HostelFinder = () => {
  const [destination, setDestination] = useState("");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("");
  
const [categoryFilter, setCategoryFilter] = useState("all");
const [favorites, setFavorites] = useState([]);
  

  const searchHotels = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        `/api/hotels/${destination}`
      );

      console.log("HOSTELS:", response.data);

      setHotels(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  console.log("SORT BY:", JSON.stringify(sortBy));

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-8">
        Hostel Finder
      </h1>

      <p className="text-cyan-400 mb-4">
  Favorites: {favorites.length}
</p>

      {/* Search Bar */}
      <div className="flex gap-3 mb-8">
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Japan, Dubai, Singapore..."
          className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white w-80"
        />

        <button
          onClick={searchHotels}
          className="px-5 py-3 rounded-xl bg-brand-primary text-brand-dark font-bold"
        >
          {loading ? (
  <span className="animate-pulse">
    Searching...
  </span>
) : (
  "Search"
)}
        </button>
      </div>
      <div className="flex gap-3 mb-6">
  <select
    value={sortBy}
    onChange={(e) => setSortBy(e.target.value)}
    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
  >
    <option value="">Sort Hotels</option>
    <option value="price">Price Low to High</option>
    <option value="safety">Safety High to Low</option>
  </select>

  <select
    value={categoryFilter}
    onChange={(e) => setCategoryFilter(e.target.value)}
    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white"
  >
    <option value="all">All Categories</option>
    <option value="Budget">Budget</option>
    <option value="Mid-Range">Mid-Range</option>
    <option value="Premium">Premium</option>
  </select>
</div>



{hotels.length === 0 && !loading && (
  <div className="text-center text-slate-400 mt-10">
    No hotels found. Try another destination.
  </div>
)}


      {/* Hotel Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[...hotels]
  .filter((hotel) =>
    categoryFilter === "all"
      ? true
      : hotel.category === categoryFilter
  )
  .sort((a, b) => {
    if (sortBy === "price") {
      return a.pricePerNight - b.pricePerNight;
    }

    if (sortBy === "safety") {
      return b.safetyScore - a.safetyScore;
    }

    return 0;
  })
  .map((hotel, index) => (
          <div
            key={index}
            className="p-5 rounded-xl bg-white/5 border border-white/10"
          >
            <h3 className="text-white text-lg font-bold">
              <img
  src={hotel.image}
  alt={hotel.name}
  className="w-full h-40 object-cover rounded-xl mb-3"
/>
              
              {hotel.name}
            </h3>

            <p className="text-slate-400 mt-2">
              Price: Rs.{hotel.pricePerNight}
            </p>

            <p className="text-yellow-400">
  ⭐ {hotel.rating}
</p>

            <p className="text-green-400">
              Safety: {hotel.safetyScore}/100
            </p>

           <span
  className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-2 ${
    hotel.category === "Budget"
      ? "bg-green-500/20 text-green-400"
      : hotel.category === "Mid-Range"
      ? "bg-yellow-500/20 text-yellow-400"
      : "bg-purple-500/20 text-purple-400"
  }`}
>
  {hotel.category}
</span>

            <p className="text-slate-500 text-sm mt-2">
              {hotel.notes}
            </p>

            <button
  onClick={() =>
    setFavorites((prev) =>
      prev.includes(hotel.name)
        ? prev.filter((h) => h !== hotel.name)
        : [...prev, hotel.name]
    )
  }
  className="mt-3 text-red-400 font-bold"
>
  {favorites.includes(hotel.name)
    ? "❤️ Saved"
    : "🤍 Save"}
</button>
{hotel.link && (
  <>
    <a
      href={hotel.link}
      target="_blank"
      rel="noreferrer"
      className="inline-block mt-3 text-brand-primary font-semibold"
    >
      Visit Website →
    </a>

    <br />

    <a
      href={hotel.link}
      target="_blank"
      rel="noreferrer"
      className="inline-block mt-3 px-4 py-2 rounded-lg bg-brand-primary text-brand-dark font-bold text-sm"
    >
      Book Now
    </a>
  </>
)}

<a
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    hotel.name
  )}`}
  target="_blank"
  rel="noreferrer"
  className="block mt-2 text-cyan-400"
>
  📍 View on Map
</a>
           
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default HostelFinder;