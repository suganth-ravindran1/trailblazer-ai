import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { getWeather } from "../services/weatherService";
import { getHotels } from "../services/hotelService";
import {
  Calendar,
  MapPin,
  Sparkles,
  Loader2,
  Trash2,
  Plus,
  Utensils,
  Shield,
  Hotel,
  ShieldCheck,
  TrendingDown,
  ChevronRight,
  Save,
  CheckCircle,
  FileText,
  AlertTriangle,
  Sun,
  Sunset,
  Moon,
  CloudSun,
  Compass
} from 'lucide-react';

import jsPDF from "jspdf";
const ItineraryPlanner = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Core State
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [weather, setWeather] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState('');
  
  // Active states
  const [activeDay, setActiveDay] = useState(1);
  const [activeTab, setActiveTab] = useState('recommendations'); // recommendations, hostels, food, notes
   const [hotels, setHotels] = useState([]);

   useEffect(() => {
  console.log("HOTELS STATE:", hotels);
}, [hotels]);
  // Custom Activity Modal Form
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);
 
  const [customActivity, setCustomActivity] = useState({
    timeOfDay: 'Morning',
    title: '',
    description: '',
    cost: '',
    locationName: ''
  });

  // AI Generation Loader steps
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const steps = [
    'Initiating Gemini AI Concierge...',
    'Analyzing solo traveler safety algorithms...',
    'Searching hostel directories matching budget constraints...',
    'Cataloging local street food & cafes under ₹200...',
    'Calculating AI Recommendation Scores...',
    'Assembling Wanderlog plan canvas...'
  ];

  // Fetch Trip Details on Mount

  const exportPDF = () => {
      const doc = new jsPDF();
doc.setFontSize(24);
doc.setTextColor(0, 102, 204);

doc.text(
  "TRAILBLAZER",
  105,
  20,
  { align: "center" }
);

doc.setFontSize(18);
doc.setTextColor(40, 40, 40);

doc.text(
  "AI Travel Intelligence Report",
  105,
  32,
  { align: "center" }
);

doc.setDrawColor(0, 102, 204);
doc.line(20, 40, 190, 40);

doc.setFontSize(12);

doc.setFontSize(12);

doc.text(`Destination: ${trip.destination}`, 20, 55);
doc.text(`Budget: Rs.${trip.budget}`, 20, 65);
doc.text(`Travel Style: ${trip.travelStyle}`, 20, 75);
doc.text(
  `Dates: ${formatDate(trip.startDate)} - ${formatDate(trip.endDate)}`,
  20,
  85
);

let y = 110;

doc.setFontSize(16);
doc.setTextColor(0, 102, 204);

doc.text("Trip Analytics", 20, y);

y += 10;

doc.setFontSize(11);
doc.setTextColor(50, 50, 50);

doc.text(`Hotel Cost: Rs.${analytics?.hotelCost || 0}`, 20, y);
y += 8;

doc.text(`Food Cost: Rs.${analytics?.foodCost || 0}`, 20, y);
y += 8;

doc.text(`Remaining Budget: Rs.${analytics?.remainingBudget || 0}`, 20, y);
y += 8;

doc.text(`Safety Score: ${analytics?.avgSafety || 90}/100`, 20, y);

y += 15;

if (weather) {
  doc.setFontSize(16);
  doc.setTextColor(0, 102, 204);

  doc.text("Weather Overview", 20, y);

  y += 10;

  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);

  doc.text(
    `Temperature: ${weather.temperature_2m}°C`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Wind Speed: ${weather.wind_speed_10m} km/h`,
    20,
    y
  );

  y += 15;
}
doc.setFontSize(16);
doc.setTextColor(0, 102, 204);

doc.text("Recommended Hotels", 20, y);

y += 12;

console.log("PDF HOTELS:", hotels);
hotels?.slice(0, 5).forEach((hotel) => {

  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);

  doc.text(
    `${hotel.name} | ${hotel.category} | Rs.${hotel.pricePerNight}`,
    20,
    y
  );

  y += 8;

});

y += 12;

doc.setFontSize(16);
doc.setTextColor(0, 102, 204);

doc.text("Recommended Restaurants", 20, y);

y += 12;




trip.restaurants?.slice(0, 5).forEach((restaurant) => {
console.log("Restaurant name:", restaurant.name);
 trip.restaurants?.slice(0, 5).forEach((restaurant) => {

  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);

  doc.text(
    restaurant.name,
    20,
    y
  );

  y += 8;

});

  y += 8;

});
  

y += 12;
console.log("PDF RESTAURANTS:", trip.restaurants);
doc.setFontSize(16);
doc.setTextColor(0, 102, 204);
if (y > 230) {
  doc.addPage();
  y = 20;
}
doc.text("AI Travel Insights", 20, y);

y += 12;

console.log(
  "PDF INSIGHTS:",
  trip.aiRecommendations
);

trip.aiRecommendations?.slice(0, 5).forEach((insight) => {

  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);

  doc.text(
    `- ${insight.title}`,
    20,
    y
  );

  y += 8;

});

y += 12;

if (y > 220) {
  doc.addPage();
  y = 20;
}
trip.itinerary?.forEach((day) => {

  doc.setFontSize(14);
doc.setDrawColor(220);
doc.line(20, y - 4, 190, y - 4);

doc.setFontSize(15);
doc.setTextColor(0, 102, 204);


  doc.text(
  `Day ${day.dayNumber}`,
  10,
  y
);

y += 10;

day.activities.forEach((activity) => {
  doc.setFontSize(10);

doc.text(
  `${activity.timeOfDay}: ${activity.title}`,
  15,
  y
);

y += 8;

});

y += 10;
});

const pages = doc.getNumberOfPages();

for (let i = 1; i <= pages; i++) {
  doc.setPage(i);

  doc.setFontSize(9);
  doc.setTextColor(120);

  doc.text(
    "Generated by TRAILBLAZER AI",
    105,
    290,
    { align: "center" }
  );
}
doc.save(`${trip.title}.pdf`);

};
  const fetchTripDetails = async () => {
    try {
      const response = await api.get(`/api/trips/${id}`);
      if (response.data.success) {

  const tripData = response.data.trip;

  setTrip(tripData);

  const hotelCost =
  tripData.hotels?.reduce(
    (sum, hotel) => sum + (hotel.pricePerNight || 0),
    0
  ) || 0;

const foodCost =
  (tripData.restaurants?.length || 0) * 500;

const remainingBudget =
  (tripData.budget || 0) - hotelCost - foodCost;

const avgSafety =
  hotels.length > 0
    ? Math.round(
        hotels.reduce(
          (sum, hotel) => sum + (hotel.safetyScore || 0),
          0
        ) / hotels.length
      )
    : 90;

const analyticsData = {
  hotelCost,
  foodCost,
  remainingBudget,
  avgSafety
};

setAnalytics(analyticsData);

console.log("Analytics:", analyticsData);

  console.log("TRIP DATA:", tripData);
console.log("INSIGHTS:", tripData.soloTravelerInsights);

  try {
    const destination =
      tripData.destination?.split(",")[0]?.trim() || "";
const hotelData = await getHotels(destination);

console.log("API RETURNED:", hotelData);

setHotels(hotelData);

  } catch (hotelError) {
    console.log("Hotel fetch failed:", hotelError);
  }
}
    } catch (err) {
      console.error('[Planner] Error fetching trip:', err.message);
      setError('Could not retrieve trip details. Make sure database server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchTripDetails();
    }
  }, [id]);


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
  // Stepper loop for AI generation loader
  useEffect(() => {
    let interval;
    if (isGenerating) {
      interval = setInterval(() => {
        setGenerationStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
      }, 2000);
    } else {
      setGenerationStep(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  // Trigger AI Generation Endpoint
  const handleGenerateItinerary = async () => {
    setIsGenerating(true);
    try {
      const response = await api.post(`/api/trips/${id}/generate`);
      if (response.data.success) {
        setTrip(response.data.trip);
      }
    } catch (err) {
      alert(err.response?.data?.message || 'AI itinerary generation failed. Check server logs.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Modify Trip document & save to DB
  const saveTripUpdates = async (updatedTrip) => {
    try {
      const response = await api.put(`/api/trips/${id}`, updatedTrip);
      if (response.data.success) {
        setTrip(response.data.trip);
      }
    } catch (err) {
      console.error('[Planner] Failed to save trip updates:', err.message);
      alert('Failed to save changes. Please try again.');
    }
  };

  // Delete activity from timeline
  const handleDeleteActivity = (dayIndex, actIndex) => {
    const updatedItinerary = [...trip.itinerary];
    updatedItinerary[dayIndex].activities.splice(actIndex, 1);
    
    const updatedTrip = { ...trip, itinerary: updatedItinerary };
    setTrip(updatedTrip);
    saveTripUpdates(updatedTrip);
  };

  // Add custom activity
  const handleAddCustomActivity = (e) => {
    e.preventDefault();
    if (!customActivity.title) return;

    const updatedItinerary = [...trip.itinerary];
    const dayIndex = updatedItinerary.findIndex(d => d.dayNumber === activeDay);
    
    if (dayIndex !== -1) {
      updatedItinerary[dayIndex].activities.push({
        ...customActivity,
        cost: Number(customActivity.cost) || 0,
        coordinates: { lat: 0, lng: 0 } // Default blank coordinate
      });

      const updatedTrip = { ...trip, itinerary: updatedItinerary };
      setTrip(updatedTrip);
      saveTripUpdates(updatedTrip);

      // Reset form
      setCustomActivity({
        timeOfDay: 'Morning',
        title: '',
        description: '',
        cost: '',
        locationName: ''
      });
      setIsActivityModalOpen(false);
    }
  };

  // Save notes block on blur
  const handleNotesBlur = (e) => {
    const updatedTrip = { ...trip, notes: e.target.value };
    saveTripUpdates(updatedTrip);
  };

  // Dynamic Date Formatter
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  // Check if trip contains activities
  const hasItinerary = trip && trip.itinerary && trip.itinerary.some(day => day.activities?.length > 0);
  const budgetHealth =
  analytics?.remainingBudget > trip?.budget * 0.5
    ? "Excellent"
    : analytics?.remainingBudget > trip?.budget * 0.2
    ? "Moderate"
    : "Risk";
  // loading view
  if (loading) {
    console.log("Hotels:", hotels);
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center gap-3 bg-brand-dark">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
        <span className="text-xs text-brand-muted font-bold tracking-wider uppercase">Loading Trip Planner...</span>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="p-8 max-w-xl mx-auto space-y-6 text-center">
        <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300">
          <AlertTriangle className="h-10 w-10 mx-auto mb-4 text-rose-400" />
          <h3 className="font-display font-bold">Planner Error</h3>
          <p className="text-xs text-brand-muted mt-2">{error || 'Trip details not found.'}</p>
        </div>
        <Link to="/dashboard" className="inline-block px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    < div className="relative min-h-screen">
      
      {/* AI GENERATING MULTI-STEP LOADER SCREEN */}
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-brand-dark/90 backdrop-blur-lg">
          <div className="max-w-md w-full text-center space-y-6 animate-pulse">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark shadow-neon-glow mx-auto">
              <Sparkles className="h-8 w-8 animate-spin-slow" />
            </div>
            
            <h2 className="font-display font-extrabold text-2xl text-slate-100 tracking-wide">
              Generating Custom Travel Intelligence
            </h2>
            
            <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-brand-primary h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${((generationStep + 1) / steps.length) * 100}%` }}
              />
            </div>
            
            <p className="text-brand-primary font-bold text-xs tracking-wider uppercase min-h-[20px]">
              {steps[generationStep]}
            </p>
            <p className="text-[10px] text-slate-500">
              Generating dynamic JSON schema matching budget and solo safety parameters...
            </p>
          </div>
        </div>
      )}

      {/* TRIP METADATA FLOATING BAR */}
      <div className="p-6 md:px-8 border-b border-white/5 bg-brand-dark/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 text-xs text-brand-muted font-bold tracking-widest uppercase">
            <Compass className="h-4 w-4 text-brand-primary" />
            <span>Trip Planner Canvas</span>
          </div>
          <h1 className="font-display font-black text-2xl md:text-3xl text-slate-100 tracking-wide mt-1.5 flex items-center gap-2">
            {trip.title}
          </h1>

          {weather && (
  <div className="mt-3 flex items-center gap-4 text-sm text-slate-300">
    <span>
      🌤 {weather.temperature_2m}°C
    </span>

    <span>
      💨 {weather.wind_speed_10m} km/h
    </span>
  </div>
)}

<button
  onClick={exportPDF}
  className="mt-3 px-4 py-2 rounded-lg bg-brand-primary text-brand-dark font-bold text-xs"
>
  📄 Export PDF
</button>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-400 font-semibold mt-2">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-primary" /> {trip.destination}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-brand-accent" /> {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
            </span>
            <span className="flex items-center gap-1.5">
              <TrendingDown className="h-3.5 w-3.5 text-brand-secondary" /> Budget: Rs.{trip.budget?.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Generate / Regenerate AI Triggers */}
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="px-4 py-2 text-xs font-bold text-brand-muted hover:text-slate-200 transition-all">
            Back to Dashboard
          </Link>
          <button
            onClick={handleGenerateItinerary}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs tracking-wider uppercase hover:scale-105 active:scale-95 transition-all shadow-glass-glow flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4 stroke-[3.0]" />
            {hasItinerary ? 'Regenerate AI Plan' : 'Generate AI Itinerary'}
          </button>
        </div>
      </div>

      
          

      {/* ANALYTICS DASHBOARD */}
     {analytics && (
  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-6">
          <div className="glass-panel p-3 rounded-xl border border-white/5">
            <p className="text-[10px] text-brand-muted uppercase">
              Hotel Cost
            </p>
            <p className="text-lg font-bold text-slate-100">
              Rs{analytics.hotelCost}
            </p>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/5">
            <p className="text-[10px] text-brand-muted uppercase">
              Food Cost
            </p>
            <p className="text-lg font-bold text-slate-100">
              Rs{analytics.foodCost}
            </p>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/5">
            <p className="text-[10px] text-brand-muted uppercase">
              Remaining
            </p>
            <p className="text-lg font-bold text-green-400">
              Rs{analytics.remainingBudget}
            </p>
          </div>

          <div className="glass-panel p-3 rounded-xl border border-white/5">
            <p className="text-[10px] text-brand-muted uppercase">
              Safety
            </p>
            <p className="text-lg font-bold text-brand-primary">
              {analytics.avgSafety}/100
            </p>
          </div>
          <div className="glass-panel p-3 rounded-xl border border-white/5">
  <p className="text-[10px] text-brand-muted uppercase">
    Budget Health
  </p>

  <p
    className={`text-lg font-bold ${
      budgetHealth === "Excellent"
        ? "text-green-400"
        : budgetHealth === "Moderate"
        ? "text-yellow-400"
        : "text-red-400"
    }`}
  >
    {budgetHealth}
  </p>
</div>
        </div>
      )}


      {/* ================= PLANNER UI WORKSPACE SPLIT CANVAS ================= */}
      {!hasItinerary ? (
        
        // SETUP PRE-GENERATED EMPTY STATE CARD
        <div className="p-8 max-w-2xl mx-auto py-20 text-center space-y-8 animate-fade-in">
          <div className="p-8 rounded-3xl glass-panel relative overflow-hidden border border-brand-primary/10 bg-gradient-to-tr from-brand-dark to-brand-primary/5">
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-brand-primary/5 blur-[80px]" />
            <Sparkles className="h-12 w-12 text-brand-primary mx-auto mb-6 animate-pulse" />
            
            <h2 className="font-display font-extrabold text-2xl text-slate-100 tracking-wide leading-snug">
              Unlock Your AI Solo Travel Plan
            </h2>
            <p className="text-brand-muted text-xs leading-relaxed mt-3 max-w-md mx-auto">
              Our Gemini AI integration will instantly construct a high-fidelity schedule for you, featuring budget hostel lookups, local restaurants, safety advice, and crowd warnings.
            </p>

            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-left mt-8 p-4 rounded-xl bg-white/5 border border-white/5 text-[11px] font-bold text-slate-400 uppercase tracking-wide">
              <div>
                <span>Travel Style</span>
                <div className="text-xs text-brand-primary mt-1">{trip.travelStyle}</div>
              </div>
              <div>
                <span>Interests ({trip.interests?.length || 0})</span>
                <div className="text-xs text-slate-300 mt-1 line-clamp-1">
                  {trip.interests?.join(', ') || 'General'}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerateItinerary}
              className="mt-8 w-full max-w-sm px-6 py-4 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-widest hover:scale-[1.01] active:scale-95 transition-all shadow-glass-glow flex items-center justify-center gap-2"
            >
              Generate Custom Itinerary
              <Sparkles className="h-4.5 w-4.5 stroke-[2.5]" />
            </button>
          </div>
        </div>

      ) : (

        // PRIMARY WANDERLOG TIMELINE SCREEN
        <div className="grid lg:grid-cols-3 min-h-[calc(100vh-140px)]">
          
          {/* LEFT TIMELINE PANEL (Days & Activities) */}
          <div className="lg:col-span-2 p-6 md:p-8 space-y-6 border-r border-white/5">
            
            {/* Day selector tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-white/5">
              {trip.itinerary.map((day) => (
                <button
                  key={day.dayNumber}
                  onClick={() => setActiveDay(day.dayNumber)}
                  className={`px-4.5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                    activeDay === day.dayNumber
                      ? 'bg-gradient-to-tr from-brand-primary/20 to-brand-accent/15 border-2 border-brand-primary text-brand-primary shadow-glass-glow'
                      : 'bg-white/5 border border-transparent text-brand-muted hover:text-slate-200'
                  }`}
                >
                  Day {day.dayNumber}
                  <span className="block text-[8px] font-medium text-slate-500 tracking-wider mt-0.5">
                    {formatDate(day.date)}
                  </span>
                </button>
              ))}
            </div>

            {/* Activities Timeline lists */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-extrabold text-base text-slate-200 tracking-wide">
                  Schedule (Day {activeDay})
                </h2>
                
                {/* Add Custom Activity Trigger */}
                <button
                  onClick={() => setIsActivityModalOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-brand-primary hover:bg-white/10 transition-all"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Place
                </button>
              </div>

              {/* Render timeline items */}
              {(() => {
                const dayPlan = trip.itinerary.find(d => d.dayNumber === activeDay);
                const dayIndex = trip.itinerary.findIndex(d => d.dayNumber === activeDay);
                
                if (!dayPlan || dayPlan.activities?.length === 0) {
                  return (
                    <div className="p-12 rounded-2xl glass-panel text-center max-w-sm mx-auto flex flex-col items-center justify-center gap-3">
                      <Calendar className="h-8 w-8 text-brand-primary/40" />
                      <h4 className="text-xs font-bold text-slate-300">No activities scheduled for today</h4>
                      <p className="text-[10px] text-brand-muted max-w-[200px]">Add custom spots manually or trigger the AI planner above.</p>
                    </div>
                  );
                }

                // Sorting activities based on TimeOfDay sequence: Morning, Afternoon, Evening, Night
                const timeSequence = { Morning: 0, Afternoon: 1, Evening: 2, Night: 3 };
                const sortedActivities = [...dayPlan.activities].sort((a, b) => timeSequence[a.timeOfDay] - timeSequence[b.timeOfDay]);

                return (
                  <div className="relative pl-6 border-l border-white/10 space-y-6 mt-4">
                    {sortedActivities.map((act, actIndex) => {
                      // Icon pickers
                      const TimeIcon = act.timeOfDay === 'Morning' ? Sun : act.timeOfDay === 'Afternoon' ? CloudSun : act.timeOfDay === 'Evening' ? Sunset : Moon;
                      return (
                        <div key={act._id || actIndex} className="relative group animate-fade-in">
                          
                          {/* Timeline dot */}
                          <div className="absolute -left-9 top-0.5 h-6 w-6 rounded-full bg-brand-dark border-2 border-brand-primary flex items-center justify-center shadow-glass-glow z-10">
                            <TimeIcon className="h-3 w-3 text-brand-primary" />
                          </div>

                          {/* Activity Card */}
                          <div className="p-5 rounded-2xl glass-panel relative overflow-hidden flex flex-col justify-between md:flex-row gap-4 border border-white/5 hover:border-brand-primary/20 transition-all">
                            
                            {/* Card Content */}
                            <div className="space-y-2 flex-grow">
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary uppercase tracking-wider">
                                  {act.timeOfDay}
                                </span>
                                {act.cost > 0 && (
                                  <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 uppercase tracking-wider">
                                    Rs{act.cost}
                                  </span>
                                )}
                              </div>

                              <h4 className="font-display font-extrabold text-sm text-slate-100">{act.title}</h4>
                              
                              <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                                {act.description}
                              </p>

                              <div className="mt-3">
  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(act.title)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-bold hover:bg-brand-primary/20 transition-all"
  >
    <MapPin className="h-3 w-3" />
    View on Map
  </a>
</div>

                              {act.locationName && (
                                <div className="inline-flex items-center gap-1 text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-2">
                                  <MapPin className="h-3 w-3 text-slate-500 shrink-0" />
                                  <span>{act.locationName}</span>
                                </div>
                              )}
                            </div>

                            {/* Card Action Remove */}
                            <div className="flex items-center justify-end shrink-0">
                              <button
                                onClick={() => handleDeleteActivity(dayIndex, actIndex)}
                                className="p-2 rounded-lg border border-transparent hover:border-rose-500/20 hover:bg-rose-500/10 text-brand-muted hover:text-rose-400 transition-all"
                                title="Remove activity"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          </div>

          {/* RIGHT ASSISTANT SIDEBAR (AI suggestions, Hostels, Food, Notes) */}
          <div className="p-6 md:p-8 space-y-6 bg-brand-dark/20 flex flex-col h-full justify-between border-t lg:border-t-0 border-white/5">
            
            <div className="space-y-6 flex-grow">
              
              {/* Tab headers */}
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-white/5 border border-white/5">
                {[
                  { id: 'recommendations', label: 'AI Recommend', icon: Sparkles },
                  { id: 'hostels', label: 'Hostels', icon: Hotel },
                  { id: 'food', label: 'Food Spot', icon: Utensils },
                  { id: 'insights', label: 'Insights', icon: Shield },
                  { id: 'notes', label: 'Trip Notes', icon: FileText }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-2 rounded-lg text-[9px] font-bold uppercase tracking-wider flex flex-col items-center gap-1 transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark shadow-glass-glow'
                        : 'text-brand-muted hover:text-slate-300'
                    }`}
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline-block">{tab.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>

              {/* ================= TAB 1: AI RECOMMENDATIONS ================= */}
              {activeTab === 'recommendations' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                      Gemini savings optimizations
                    </span>
                  </div>

                  {trip.aiRecommendations?.map((rec, rIdx) => (
                    <div key={rIdx} className="p-4 rounded-xl glass-panel relative overflow-hidden border border-white/5 space-y-2">
                      <div className="absolute top-0 right-0 h-10 w-10 bg-brand-accent/5 rounded-full blur-md" />
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-brand-accent/10 text-brand-accent uppercase tracking-wider">
                          Match Score: {rec.recommendationScore}%
                        </span>
                        {rec.savings > 0 && (
                          <span className="text-[9px] font-bold text-brand-secondary">
                            Est. Save: Rs{rec.savings}
                          </span>
                        )}
                      </div>
                      <h4 className="font-display font-extrabold text-xs text-slate-200">{rec.title}</h4>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">{rec.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* ================= INSIGHTS TAB ================= */}
{activeTab === 'insights' && (
  <div className="space-y-4 animate-fade-in">

    <div className="flex items-center justify-between border-b border-white/5 pb-2">
      <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
        Solo Traveler Insights
      </span>
    </div>

    {trip?.soloTravelerInsights?.map((item, idx) => (
      <div
        key={idx}
        className="p-4 rounded-xl glass-panel border border-white/5"
      >
        <h4 className="font-bold text-brand-primary text-xs">
          🛡 Travel Insight
        </h4>

        <p className="text-xs text-slate-400 mt-2">
          {item.insight}
        </p>
      </div>
    ))}

  </div>
)}

              {/* ================= TAB 2: SUGGESTED HOSTELS ================= */}
              {activeTab === 'hostels' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                      Solo safety hostels
                    </span>
                  </div>

                 {hotels?.map((hostel, hIdx) => (
                    <div key={hIdx} className="p-4 rounded-xl glass-panel border border-white/5 space-y-2">
                 <img
  src={hostel.image}
  alt={hostel.name}
  className="w-full h-28 object-cover rounded-lg mb-2"
/>

<div className="flex justify-between items-start">
  <div>
    <h4 className="font-display font-extrabold text-xs text-slate-200">
      {hostel.name}
    </h4>

    <span
      className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
      hostel.category?.trim() === "Budget"
          ? "bg-green-500/20 text-green-400"
          : hostel.category === "Mid-Range"
          ? "bg-yellow-500/20 text-yellow-400"
          : "bg-red-500/20 text-red-400"
      }`}
    >
   {hostel.category?.trim() === "Budget" && "🟢 Budget"}
{hostel.category?.trim() === "Mid-Range" && "🟡 Mid Range"}
{hostel.category?.trim() === "Luxury" && "🔴 Luxury"}
    </span>
  </div>

  <span className="text-[9px] font-bold text-brand-secondary">
    ₹{hostel.pricePerNight}/n
  </span>
      {/* TEMP DEBUG */}
    <p className="text-red-400 text-xs">
      {hostel.category}
    </p>
  
</div>

                      <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-wider">
                        <span className="text-slate-400">Rating: {hostel.rating} ★</span>
                        <span className="text-brand-primary flex items-center gap-0.5">
                          <ShieldCheck className="h-3 w-3" /> Safety: {hostel.safetyScore}%
                        </span>
                      </div>
                      
                      <p className="text-[10px] text-slate-400 leading-relaxed mt-1 font-semibold">{hostel.notes}</p>
  <button
  onClick={() => {
    const alreadySaved = (trip.hotels || []).some(
  h => h.name === hostel.name
);

if (alreadySaved) {
  alert("Hotel already saved!");
  return;
}

const updatedTrip = {
  ...trip,
  hotels: [...(trip.hotels || []), hostel]
};

saveTripUpdates(updatedTrip);
  }}
  className="mt-2 px-3 py-1.5 rounded-lg bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-bold hover:bg-brand-primary/20 transition-all"
>
  ❤️ Save Stay
</button>

<a
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hostel.name + " " + trip.destination)}
`}
  target="_blank"
  rel="noopener noreferrer"
  className="ml-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold hover:bg-cyan-500/20 transition-all inline-flex items-center gap-1"
>
  📍 Hotel Map
</a>
                    
                    </div>
                  ))}
                </div>
              )}

              {/* ================= TAB 3: LOCAL FOOD SPOTS ================= */}
              {activeTab === 'food' && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                      Traveler Food Picks
                    </span>
                  </div>

                  {trip.restaurants?.map((rest, fIdx) => (
                    <div key={fIdx} className="p-4 rounded-xl glass-panel border border-white/5 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-display font-extrabold text-xs text-slate-200 line-clamp-1">{rest.name}</h4>
                       <span
  className={`px-2 py-1 rounded-full text-[8px] font-bold uppercase tracking-wider ${
    rest.priceTier === "Under ₹100"
      ? "bg-green-500/20 text-green-400"
      : rest.priceTier === "Under ₹200"
      ? "bg-yellow-500/20 text-yellow-400"
      : rest.priceTier === "Under ₹500"
      ? "bg-orange-500/20 text-orange-400"
      : "bg-red-500/20 text-red-400"
  }`}
>
  {rest.priceTier}
</span>
                      </div>

                      <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-wider">
                        <span className="text-slate-400">
  ⭐ {rest.rating || 4.5}
</span>
                        <span className="text-brand-primary">
  {rest.cuisine || "Local Cuisine"}
</span>
                      </div>
<p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
  {rest.notes || "Popular local food destination recommended for travelers."}
</p>

<a
  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rest.name)}`}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-primary hover:text-brand-accent transition-colors"
>
  🗺 View on Map
</a>
                    </div>
                  ))}
                </div>
              )}

              {/* ================= TAB 4: WANDERLOG MARKDOWN NOTES ================= */}
              {activeTab === 'notes' && (
                <div className="space-y-4 animate-fade-in flex flex-col h-full min-h-[300px]">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">
                      Markdown Notes (Autosaved)
                    </span>
                  </div>

                  <textarea
                    defaultValue={trip.notes || ''}
                    onBlur={handleNotesBlur}
                    placeholder="Type notes, restaurant links, local bus route guides, scooter contact info..."
                    className="w-full flex-grow p-4 rounded-xl bg-brand-dark/40 border border-white/5 text-slate-200 text-xs focus:outline-none focus:border-brand-primary/40 focus:ring-1 focus:ring-brand-primary/20 placeholder-slate-600 resize-none min-h-[250px]"
                  />
                  <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider text-right flex items-center justify-end gap-1.5">
                    <Save className="h-3.5 w-3.5" />
                    <span>Focus out to trigger save</span>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      )}

      {/* ================= ADD CUSTOM TIMELINE ACTIVITY DIALOG MODAL ================= */}
      {isActivityModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-dark/70 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl glass-panel p-8 shadow-glass border-neon-glow animate-fade-in relative z-50">
            
            <h3 className="font-display font-extrabold text-base text-slate-100 flex items-center gap-2 mb-2">
              Add Place to Day {activeDay} Timeline <MapPin className="h-4.5 w-4.5 text-brand-primary" />
            </h3>
            <p className="text-xs text-brand-muted mb-6">Manually append customized itineraries to your travel planner.</p>

            <form onSubmit={handleAddCustomActivity} className="space-y-4">
              
              {/* Time of day */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Time of Day</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {['Morning', 'Afternoon', 'Evening', 'Night'].map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setCustomActivity({ ...customActivity, timeOfDay: time })}
                      className={`py-2 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all border ${
                        customActivity.timeOfDay === time
                          ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                          : 'border-white/5 bg-white/5 text-brand-muted hover:text-slate-200'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Place Name / Activity</label>
                <input
                  type="text"
                  placeholder="e.g. Lunch at Mum's Kitchen"
                  value={customActivity.title}
                  onChange={(e) => setCustomActivity({ ...customActivity, title: e.target.value })}
                  className="w-full glass-input text-xs"
                  required
                />
              </div>

              {/* Location */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Address / Area</label>
                <input
                  type="text"
                  placeholder="e.g. Panaji, North Goa"
                  value={customActivity.locationName}
                  onChange={(e) => setCustomActivity({ ...customActivity, locationName: e.target.value })}
                  className="w-full glass-input text-xs"
                />
              </div>

              {/* Cost and description flex row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1 flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Cost (₹)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={customActivity.cost}
                    onChange={(e) => setCustomActivity({ ...customActivity, cost: e.target.value })}
                    className="w-full glass-input text-xs"
                  />
                </div>
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Description / Tips</label>
                  <input
                    type="text"
                    placeholder="e.g. Highly safe, busy, try local fish curry."
                    value={customActivity.description}
                    onChange={(e) => setCustomActivity({ ...customActivity, description: e.target.value })}
                    className="w-full glass-input text-xs"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-6 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsActivityModalOpen(false)}
                  className="px-5 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-slate-400 font-semibold text-xs transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-wider transition-all"
                >
                  Add Place
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ItineraryPlanner;
