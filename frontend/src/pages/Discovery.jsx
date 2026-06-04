import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Utensils, 
  Hotel, 
  Plus, 
  Coins, 
  Loader2, 
  Compass, 
  Globe,
  Star,
  CheckCircle,
  HelpCircle,
  Map
} from 'lucide-react';

const Discovery = () => {
  const { user } = useAuth();
  
  // Search States
  const [destination, setDestination] = useState('Goa');
  const [activeMode, setActiveMode] = useState('hostels'); // hostels, food
  
  // Lists & Loaders
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState('');
  
  // Food Filters
  const [budgetTier, setBudgetTier] = useState(''); // Under ₹100, Under ₹200, Under ₹500
  const [dietaryTag, setDietaryTag] = useState(''); // Vegetarian, Vegan, Non-Vegetarian
  
  // Hostel Filters
  const [maxHostelPrice, setMaxHostelPrice] = useState('');
  
  // Map Interactive Pin Hover state
  const [hoveredItem, setHoveredItem] = useState(null);

  // Fetch Hostels / Food based on query and filters
  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeMode === 'hostels') {
        const queryParams = new URLSearchParams({ destination });
        if (maxHostelPrice) queryParams.append('maxPrice', maxHostelPrice);
        
        const response = await api.get(`/api/discovery/hostels?${queryParams.toString()}`);
        if (response.data.success) {
          setItems(response.data.hostels);
        }
      } else {
        const queryParams = new URLSearchParams({ destination });
        if (budgetTier) queryParams.append('budget', budgetTier);
        if (dietaryTag) queryParams.append('diet', dietaryTag);
        
        const response = await api.get(`/api/discovery/food?${queryParams.toString()}`);
        if (response.data.success) {
          setItems(response.data.restaurants);
        }
      }
    } catch (err) {
      console.error('[Discovery] Error fetching search data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch traveler active trips to populate the "Save to Trip" select lists
  const fetchTrips = async () => {
    try {
      const response = await api.get('/api/trips');
      if (response.data.success) {
        setTrips(response.data.trips);
        if (response.data.trips.length > 0) {
          setSelectedTripId(response.data.trips[0]._id);
        }
      }
    } catch (err) {
      console.error('[Discovery] Error fetching user trips:', err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeMode, budgetTier, dietaryTag, maxHostelPrice]);

  useEffect(() => {
    fetchTrips();
  }, []);

  useEffect(() => {

  const loadWeather = async () => {

    try {

      const data =
        await getWeather(
          52.5200,
          13.4050
        );

      setWeather(data);

    } catch (err) {

      console.log(err);

    }

  };

  loadWeather();

}, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (destination.trim()) {
      fetchData();
    }
  };

  // Save restaurant or hostel directly into selected Trip
  const handleSaveToTrip = async (item) => {
    if (!selectedTripId) {
      alert('Please plan or select a Trip from the Dashboard first!');
      return;
    }

    try {
      // 1. Fetch current trip details
      const tripRes = await api.get(`/api/trips/${selectedTripId}`);
      if (!tripRes.data.success) throw new Error('Could not fetch target trip');
      
      const trip = tripRes.data.trip;

      // 2. Append item details
      if (activeMode === 'hostels') {
        const exists = trip.hotels?.some(h => h.name === item.name);
        if (exists) {
          alert('This hostel is already saved to your trip collections!');
          return;
        }
        trip.hotels.push({
          name: item.name,
          pricePerNight: item.pricePerNight,
          rating: item.rating,
          safetyScore: item.safetyScore,
          coordinates: item.coordinates,
          notes: item.aiReason
        });
      } else {
        const exists = trip.restaurants?.some(r => r.name === item.name);
        if (exists) {
          alert('This restaurant is already saved to your trip collections!');
          return;
        }
        trip.restaurants.push({
          name: item.name,
          priceTier: item.priceTier,
          rating: item.rating,
          cuisine: item.cuisine,
          location: item.location,
          coordinates: item.coordinates,
          notes: item.aiReason
        });
      }

      // 3. Save updated trip to MongoDB
      const saveRes = await api.put(`/api/trips/${selectedTripId}`, trip);
      if (saveRes.data.success) {
        alert(`Successfully saved "${item.name}" directly into your trip: "${trip.title}"! You can now drag/add it to your itinerary day schedule.`);
      }
    } catch (err) {
      console.error('[Discovery] Save place error:', err.message);
      alert('Failed to save place to trip. Check server logs.');
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-slate-100 flex items-center gap-2">
            Destination Discovery <Compass className="h-5 w-5 text-brand-primary" />
          </h1>
          <p className="text-brand-muted text-xs md:text-sm mt-1">
            Search cities, filter budgets, and retrieve solo-suitability thali spots & hostels ranked by computed score matches.
          </p>
        </div>

        {/* Global Select Trip capsule */}
        {trips.length > 0 ? (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-brand-muted">
            <span className="font-bold uppercase tracking-wider text-[9px] text-brand-primary shrink-0">Saving to:</span>
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer max-w-[150px] truncate"
            >
              {trips.map((t) => (
                <option key={t._id} value={t._id} className="bg-brand-dark text-slate-200">
                  {t.title}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <Link to="/dashboard" className="text-xs font-semibold px-4 py-2 rounded-xl bg-white/5 text-brand-muted border border-white/5 hover:text-slate-200 transition-all">
            Plan a Trip to start saving spots!
          </Link>
        )}
      </div>

      {/* SEARCH AND TOGGLE SWITCH BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        
        {/* Search Input bar */}
        <form onSubmit={handleSearchSubmit} className="w-full md:flex-grow relative flex gap-2">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-3.5 h-4 w-4 text-brand-muted" />
            <input
              type="text"
              placeholder="Search Destination (e.g. Goa, Pondicherry, Bangalore...)"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full glass-input pl-11 text-xs sm:text-sm"
              required
            />
          </div>
          <button
            type="submit"
            className="px-6 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-wider hover:brightness-105 active:scale-95 transition-all"
          >
            Search
          </button>
        </form>

        {/* Selector Mode Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-xl bg-white/5 border border-white/5 w-full md:w-auto shrink-0">
          <button
            onClick={() => { setActiveMode('hostels'); setItems([]); }}
            className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              activeMode === 'hostels'
                ? 'bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark shadow-glass-glow'
                : 'text-brand-muted hover:text-slate-200'
            }`}
          >
            <Hotel className="h-4 w-4" />
            Solo Hostels
          </button>
          <button
            onClick={() => { setActiveMode('food'); setItems([]); }}
            className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
              activeMode === 'food'
                ? 'bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark shadow-glass-glow'
                : 'text-brand-muted hover:text-slate-200'
            }`}
          >
            <Utensils className="h-4 w-4" />
            Budget Food
          </button>
        </div>

      </div>

      {/* FILTER PANEL BUTTON GRID */}
      <section className="flex flex-wrap gap-2.5 items-center p-4 rounded-2xl glass-panel border border-white/5">
        <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest mr-2 flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5 text-brand-primary" /> Quick Filters:
        </span>
        
        {/* Dynamic filter render based on mode */}
        {activeMode === 'food' ? (
          <>
            {/* Price filters */}
            {['Under ₹100', 'Under ₹200', 'Under ₹500'].map((tier) => (
              <button
                key={tier}
                onClick={() => setBudgetTier(budgetTier === tier ? '' : tier)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  budgetTier === tier
                    ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                    : 'border-white/5 bg-white/5 text-brand-muted hover:text-slate-200'
                }`}
              >
                {tier}
              </button>
            ))}
            <div className="h-4 w-px bg-white/10 mx-2 hidden sm:block" />
            {/* Dietary filters */}
            {['Vegetarian', 'Vegan', 'Non-Vegetarian'].map((diet) => (
              <button
                key={diet}
                onClick={() => setDietaryTag(dietaryTag === diet ? '' : diet)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  dietaryTag === diet
                    ? 'border-brand-secondary bg-brand-secondary/10 text-brand-secondary'
                    : 'border-white/5 bg-white/5 text-brand-muted hover:text-slate-200'
                }`}
              >
                {diet}
              </button>
            ))}
          </>
        ) : (
          <>
            {/* Max Hostel Price range */}
            {[500, 750, 1000].map((price) => (
              <button
                key={price}
                onClick={() => setMaxHostelPrice(maxHostelPrice === price ? '' : price)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  maxHostelPrice === price
                    ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                    : 'border-white/5 bg-white/5 text-brand-muted hover:text-slate-200'
                }`}
              >
                Under ₹{price} / Night
              </button>
            ))}
          </>
        )}
      </section>

      {/* DISCOVERY WORKSPACE SPLIT GRID */}
      <div className="grid lg:grid-cols-3 gap-8 min-h-[500px]">
        
        {/* LEFT SEARCH CARDS RESULTS */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="h-96 rounded-2xl glass-panel flex flex-col items-center justify-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
              <span className="text-xs text-brand-muted font-bold tracking-wider uppercase">Searching directories...</span>
            </div>
          ) : items.length === 0 ? (
            <div className="p-12 rounded-2xl glass-panel text-center max-w-sm mx-auto flex flex-col items-center justify-center gap-3">
              <HelpCircle className="h-10 w-10 text-brand-muted/40" />
              <h3 className="font-display font-bold text-slate-200">No matches found</h3>
              <p className="text-[10px] text-brand-muted">Try removing active filters or typing a broad city query like Goa.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {items.map((item, idx) => (
                <div 
                  key={idx} 
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`p-5 rounded-2xl glass-panel border flex flex-col justify-between h-full transition-all duration-300 ${
                    hoveredItem?.name === item.name 
                      ? 'border-brand-primary/30 shadow-neon-glow bg-brand-dark/50' 
                      : 'border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Matching score & Vibe */}
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-brand-primary text-brand-dark uppercase tracking-widest leading-none shadow-glass-glow flex items-center gap-1">
                        <Sparkles className="h-3 w-3" /> Match: {item.recommendationScore}%
                      </span>
                      
                      {activeMode === 'hostels' ? (
                        <span className="text-xs text-brand-secondary font-bold">
                          ₹{item.pricePerNight} <span className="text-[9px] text-brand-muted font-semibold">/night</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">
                          {item.priceTier}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <div>
                      <h4 className="font-display font-extrabold text-sm text-slate-100 line-clamp-1">{item.name}</h4>
                      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-500 mt-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                        <span>{item.location || item.cuisine}</span>
                        <span>•</span>
                        <span>{item.distance}</span>
                      </div>
                    </div>

                    {/* Safety / Ratings badges */}
                    <div className="flex flex-wrap gap-2 text-[9px] font-bold tracking-wider uppercase">
                      <span className="px-2 py-1 rounded bg-white/5 text-slate-400 flex items-center gap-1">
                        <Star className="h-3 w-3 text-amber-400 fill-amber-400" /> {item.rating} ★
                      </span>
                      {activeMode === 'hostels' && (
                        <span className="px-2 py-1 rounded bg-brand-primary/10 text-brand-primary flex items-center gap-1">
                          <ShieldCheck className="h-3 w-3" /> Safety: {item.safetyScore}%
                        </span>
                      )}
                    </div>

                    {/* AI Recommendation Reason */}
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-[10px] text-slate-400 leading-relaxed font-semibold">
                      <div className="text-[8px] font-bold uppercase tracking-widest text-brand-primary mb-1 flex items-center gap-1">
                        <Sparkles className="h-2.5 w-2.5 text-brand-primary" /> Concierge AI Recommendation:
                      </div>
                      {item.aiReason}
                    </div>

                  </div>

                  {/* Save to trip dropdown/action */}
                  <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">
                      Calculated for {user?.name.split(' ')[0]}
                    </span>
                    <button
                      onClick={() => handleSaveToTrip(item)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-brand-primary/15 border border-white/10 hover:border-brand-primary/20 text-[9px] font-bold uppercase tracking-widest text-slate-300 hover:text-brand-primary transition-all"
                    >
                      <Plus className="h-3 w-3 stroke-[2.5]" />
                      Save Spot
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT INTERACTIVE RADAR FALLBACK MAP */}
        <div className="p-6 rounded-2xl glass-panel h-[500px] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 h-40 w-40 bg-brand-primary/5 rounded-full blur-[80px]" />
          
          <div>
            <h3 className="font-display font-extrabold text-sm text-slate-200 flex items-center gap-2">
              Solo Travel Live Coordinates Map <Map className="h-4 w-4 text-brand-primary animate-pulse" />
            </h3>
            <span className="text-[9px] text-brand-muted uppercase tracking-wider font-bold">Simulated active geo-indexing plotter</span>
          </div>

          {/* Fallback Vector Grid Map panel */}
          <div className="flex-grow my-4 rounded-xl bg-brand-dark/60 border border-white/5 relative overflow-hidden flex items-center justify-center">
            
            {/* Visual background gridlines */}
            <div className="absolute inset-0 z-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            {/* Simulated Radar sweeping glow */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(20,184,166,0.02)_0px,transparent_70%)]" />

            {/* Render vector pins */}
            {items.map((item, idx) => {
              // Calculate dynamic percentage spreads so they land realistically on our grid map
              const seedX = (item.coordinates?.lng || 73.82) * 1000 % 60 + 20; // 20% to 80% range
              const seedY = (item.coordinates?.lat || 15.49) * 1000 % 60 + 20;

              const isHovered = hoveredItem?.name === item.name;

              return (
                <div
                  key={idx}
                  className="absolute z-10 transition-all duration-200 cursor-pointer"
                  style={{ left: `${seedX}%`, top: `${seedY}%` }}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {/* Glowing Marker Pin */}
                  <div className="relative flex items-center justify-center">
                    <span className={`absolute h-4 w-4 rounded-full transition-all duration-300 ${
                      isHovered ? 'bg-brand-primary animate-ping opacity-75' : 'bg-brand-accent animate-ping opacity-25'
                    }`} />
                    <div className={`h-2.5 w-2.5 rounded-full border border-white/20 transition-all ${
                      isHovered ? 'bg-brand-primary scale-125 shadow-neon-glow' : 'bg-brand-accent'
                    }`} />
                  </div>

                  {/* Mini Hover Tooltip */}
                  {isHovered && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 p-2 rounded-lg bg-brand-dark/95 border border-brand-primary/30 shadow-glass text-center z-30 animate-fade-in pointer-events-none">
                      <span className="block text-[8px] font-bold text-slate-200 truncate">{item.name}</span>
                      <span className="block text-[7px] text-brand-primary font-medium tracking-wider uppercase mt-0.5">
                        Match: {item.recommendationScore}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Coordinates compass grid indicator */}
            <div className="absolute bottom-3 left-3 text-[8px] font-bold tracking-widest text-slate-600 uppercase">
              GPS Scale: 1 unit / 120m
            </div>
            
            <div className="absolute top-3 right-3 text-[8px] font-bold tracking-widest text-slate-500 uppercase flex items-center gap-1.5">
              <Globe className="h-3 w-3 animate-spin-slow text-brand-primary" />
              <span>{destination.split(',')[0]} (LIVE)</span>
            </div>
          </div>

          <div className="text-[10px] text-brand-muted leading-relaxed flex items-center gap-2 border-t border-white/5 pt-3 font-semibold">
            <Globe className="h-4 w-4 text-brand-primary shrink-0" />
            <span>Click "Save Spot" to append any hostel/food spot to your active Wanderlog itinerary days timeline!</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Discovery;
