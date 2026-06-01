import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  Plus, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Sparkles, 
  AlertTriangle, 
  Loader2, 
  TrendingUp, 
  Compass, 
  ShieldAlert, 
  CalendarDays,
  Coins
} from 'lucide-react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Trip Modal Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTripData, setNewTripData] = useState({
    title: '',
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    travelStyle: 'Solo Explorer',
    interests: []
  });
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');

  const travelStyles = ['Backpacker', 'Adventure', 'Luxury', 'Digital Nomad', 'Solo Explorer'];
  const interestsList = ['Beaches', 'Mountains', 'Historical', 'Spiritual', 'Adventure', 'Wildlife', 'Food Tourism'];

  // Load User Trips from MongoDB
  const fetchTrips = async () => {
    try {
      const response = await api.get('/api/trips');
      if (response.data.success) {
        setTrips(response.data.trips);
      }
    } catch (err) {
      console.error('[Dashboard] Error fetching trips:', err.message);
      setError('Could not retrieve your trips. Make sure database server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
    // Default form pre-population from user profile
    if (user) {
      setNewTripData(prev => ({
        ...prev,
        travelStyle: user.travelStyle || 'Solo Explorer',
        interests: user.interests || []
      }));
    }
  }, [user]);

  const handleFormChange = (e) => {
    setNewTripData({
      ...newTripData,
      [e.target.name]: e.target.value
    });
  };

  const handleInterestToggle = (interest) => {
    let updated = [...newTripData.interests];
    if (updated.includes(interest)) {
      updated = updated.filter(i => i !== interest);
    } else {
      updated.push(interest);
    }
    setNewTripData({ ...newTripData, interests: updated });
  };

  const handleCreateTrip = async (e) => {
    e.preventDefault();
    setModalError('');

    if (!newTripData.title || !newTripData.destination || !newTripData.startDate || !newTripData.endDate || !newTripData.budget) {
      setModalError('Please fill in all required fields');
      return;
    }

    setModalLoading(true);
    try {
      const response = await api.post('/api/trips', {
        ...newTripData,
        budget: Number(newTripData.budget)
      });
      if (response.data.success) {
        setTrips([...trips, response.data.trip]);
        setIsModalOpen(false);
        // Reset modal form
        setNewTripData({
          title: '',
          destination: '',
          startDate: '',
          endDate: '',
          budget: '',
          travelStyle: user?.travelStyle || 'Solo Explorer',
          interests: user?.interests || []
        });
      }
    } catch (err) {
      setModalError(err.response?.data?.message || 'Failed to create trip');
    } finally {
      setModalLoading(false);
    }
  };

  // Helper calculation metrics
  const upcomingTripsCount = trips.filter(t => new Date(t.startDate) >= new Date()).length;
  const totalTripsBudget = trips.reduce((sum, t) => sum + (t.budget || 0), 0);
  const totalSavedPlaces = trips.reduce((sum, t) => sum + (t.savedPlaces?.length || 0), 0);
  const totalSpent = trips.reduce((sum, t) => {
    const tripExpenses = t.expenses?.reduce((s, e) => s + e.amount, 0) || 0;
    return sum + tripExpenses;
  }, 0);

  // Format dynamic dates
  const formatDate = (dStr) => {
    if (!dStr) return '';
    const d = new Date(dStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // --- Dynamic Dashboard Charts Mock Setup ---
  // Spending trends gradient line chart
  const spendingChartData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    datasets: [
      {
        label: 'Daily Expenditure (₹)',
        data: totalSpent > 0 ? [800, 1200, 700, 1500, 900, 1100, totalSpent] : [1200, 900, 1800, 600, 1400, 800, 1100],
        fill: true,
        borderColor: '#14b8a6', // Teal
        backgroundColor: 'rgba(20, 184, 166, 0.05)',
        tension: 0.4,
        pointBackgroundColor: '#6366f1', // Indigo points
      }
    ]
  };

  // Trip category distribution doughnut chart
  const categoryChartData = {
    labels: ['Hostels', 'Street Food', 'Transport', 'Activities', 'Souvenirs'],
    datasets: [
      {
        data: [45, 25, 15, 10, 5],
        backgroundColor: [
          'rgba(20, 184, 166, 0.7)',  // Teal
          'rgba(16, 185, 129, 0.7)',  // Emerald
          'rgba(99, 102, 241, 0.7)',  // Indigo
          'rgba(245, 158, 11, 0.7)',  // Amber
          'rgba(244, 63, 94, 0.7)'    // Rose
        ],
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)'
      }
    ]
  };

  // Monthly activity bar chart
  const monthlyActivityData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Days Traveled',
        data: [3, 7, 0, 4, 9, trips.length * 3 || 3],
        backgroundColor: 'rgba(99, 102, 241, 0.65)',
        borderRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 9 } } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 9 } } }
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-slate-100 flex items-center gap-2">
            Solo Traveler Cockpit <Sparkles className="h-5 w-5 text-brand-primary" />
          </h1>
          <p className="text-brand-muted text-xs md:text-sm mt-1">
            Analyzing budgets, safety indices, and itineraries based on your <span className="text-brand-primary font-bold">{user?.travelStyle}</span> profile.
          </p>
        </div>
        
        {/* Create trip button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs tracking-wider uppercase hover:scale-105 active:scale-95 transition-all shadow-glass-glow flex items-center gap-2"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          Plan a New Trip
        </button>
      </div>

      {/* Database Warning Banner if server offline */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 font-semibold shadow-neon-glow">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* METRIC STATISTICS GRID */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Budget metric */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-brand-primary/5 rounded-full blur-xl" />
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Planned Budget</span>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="font-display font-extrabold text-xl md:text-3xl text-slate-200">₹{totalTripsBudget.toLocaleString()}</span>
          </div>
          <span className="text-[9px] text-brand-primary font-medium block mt-1">Across all trips</span>
        </div>

        {/* Trips count metric */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-brand-accent/5 rounded-full blur-xl" />
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Active & Upcoming</span>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="font-display font-extrabold text-xl md:text-3xl text-slate-200">{upcomingTripsCount}</span>
            <span className="text-xs text-brand-muted">trips</span>
          </div>
          <span className="text-[9px] text-brand-primary font-medium block mt-1">Pending AI generations</span>
        </div>

        {/* Saved places count */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-brand-secondary/5 rounded-full blur-xl" />
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Saved Local Spots</span>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="font-display font-extrabold text-xl md:text-3xl text-slate-200">{totalSavedPlaces}</span>
            <span className="text-xs text-brand-muted">locations</span>
          </div>
          <span className="text-[9px] text-brand-primary font-medium block mt-1">Wanderlog collections</span>
        </div>

        {/* Expenses sum metric */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden">
          <div className="absolute top-0 right-0 h-16 w-16 bg-rose-500/5 rounded-full blur-xl" />
          <span className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Total Spent</span>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="font-display font-extrabold text-xl md:text-3xl text-rose-300">₹{totalSpent.toLocaleString()}</span>
          </div>
          <span className="text-[9px] text-rose-400 font-medium block mt-1">Logged expenses</span>
        </div>
      </section>

      {/* CORE TRIPS LIST & GRIDS */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-lg text-slate-300 tracking-wide">
          My Trip Itineraries
        </h2>

        {loading ? (
          <div className="py-20 rounded-2xl glass-panel flex flex-col items-center justify-center gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
            <span className="text-xs text-brand-muted">Syncing traveler database...</span>
          </div>
        ) : trips.length === 0 ? (
          <div className="p-10 rounded-2xl glass-panel border border-dashed border-white/10 flex flex-col items-center justify-center text-center max-w-xl mx-auto">
            <CalendarDays className="h-10 w-10 text-brand-primary/40 mb-4" />
            <h3 className="font-display font-bold text-slate-200">No Trips Planned Yet</h3>
            <p className="text-brand-muted text-xs mt-2 max-w-xs leading-relaxed">
              Create your very first Wanderlog-inspired trip. We will build custom day plans and weather grids for you!
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-6 px-5 py-2.5 rounded-xl bg-brand-primary/10 hover:bg-brand-primary/20 border border-brand-primary/20 text-brand-primary font-bold text-xs tracking-wider uppercase transition-all"
            >
              Plan Your First Trip
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => {
              const tripDays = trip.itinerary?.length || 1;
              return (
                <div key={trip._id} className="rounded-2xl glass-panel glass-panel-hover overflow-hidden flex flex-col h-full justify-between">
                  {/* Card Banner mockup */}
                  <div className="h-28 bg-gradient-to-tr from-brand-accent/25 via-brand-dark to-brand-primary/25 border-b border-white/5 relative p-4 flex flex-col justify-end">
                    <span className="absolute top-3 right-3 text-[8px] font-bold px-2 py-0.5 rounded-full bg-brand-primary text-brand-dark uppercase tracking-widest leading-none">
                      {trip.travelStyle}
                    </span>
                    <h3 className="font-display font-extrabold text-base text-slate-100 tracking-wide line-clamp-1">{trip.title}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-brand-primary font-semibold mt-1">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{trip.destination}</span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 flex-grow space-y-4">
                    <div className="grid grid-cols-2 gap-3 text-[10px] font-bold tracking-wider text-brand-muted uppercase">
                      <div>
                        <span>Dates</span>
                        <div className="text-xs text-slate-300 font-semibold mt-1 flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-brand-primary" />
                          <span>{formatDate(trip.startDate)}</span>
                        </div>
                      </div>
                      <div>
                        <span>Duration</span>
                        <div className="text-xs text-slate-300 font-semibold mt-1">
                          <span>{tripDays} Day Plan</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-[10px] font-bold tracking-wider text-brand-muted uppercase">
                      <div>
                        <span>Budget</span>
                        <div className="text-xs text-brand-secondary font-bold mt-1">
                          <span>₹{trip.budget?.toLocaleString()}</span>
                        </div>
                      </div>
                      <div>
                        <span>Saved places</span>
                        <div className="text-xs text-brand-accent font-bold mt-1">
                          <span>{trip.savedPlaces?.length || 0} spots</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer action links */}
                  <div className="px-5 pb-5 border-t border-white/5 pt-4 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-brand-primary">
                      AI Plan Ready
                    </span>
                    <button
                      onClick={() => navigate(`/itinerary/${trip._id}`)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-tr from-brand-primary/20 to-brand-accent/15 border border-brand-primary/30 hover:border-brand-primary/60 text-xs font-bold text-slate-200 transition-all"
                    >
                      Open Planner
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* DYNAMIC ANALYTICS CHARTS SECTION */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-lg text-slate-300 tracking-wide">
          Financial Trends & Activity Logs
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Spending trends */}
          <div className="p-6 rounded-2xl glass-panel h-80 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-200 flex items-center gap-2">
                Daily Budget Trends <TrendingUp className="h-4 w-4 text-brand-primary" />
              </h3>
              <span className="text-[9px] text-brand-muted uppercase tracking-wider font-bold">Simulated active expenditure</span>
            </div>
            <div className="h-56 relative mt-4">
              <Line data={spendingChartData} options={chartOptions} />
            </div>
          </div>

          {/* Category distribution */}
          <div className="p-6 rounded-2xl glass-panel h-80 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-200 flex items-center gap-2">
                Expense Categories <Coins className="h-4 w-4 text-brand-accent" />
              </h3>
              <span className="text-[9px] text-brand-muted uppercase tracking-wider font-bold">Budget percentage slice</span>
            </div>
            <div className="h-56 relative mt-4 flex items-center justify-center">
              <Doughnut 
                data={categoryChartData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: true, position: 'bottom', labels: { color: '#94a3b8', font: { size: 9 } } } }
                }} 
              />
            </div>
          </div>

          {/* Monthly days traveled */}
          <div className="p-6 rounded-2xl glass-panel h-80 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-sm text-slate-200 flex items-center gap-2">
                Monthly Travel activity <Calendar className="h-4 w-4 text-brand-secondary" />
              </h3>
              <span className="text-[9px] text-brand-muted uppercase tracking-wider font-bold">Days on road log</span>
            </div>
            <div className="h-56 relative mt-4">
              <Bar data={monthlyActivityData} options={chartOptions} />
            </div>
          </div>

        </div>
      </section>

      {/* ================= PLAN TRIP DIALOG MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-brand-dark/70 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-2xl glass-panel p-8 shadow-glass border-neon-glow animate-fade-in relative z-50">
            
            <h3 className="font-display font-extrabold text-xl text-slate-100 flex items-center gap-2 mb-2">
              Plan Your Solo Adventure <MapPin className="h-5 w-5 text-brand-primary" />
            </h3>
            <p className="text-xs text-brand-muted mb-6">Create a trip framework, then layer weather, hotels, and food.</p>

            {modalError && (
              <div className="mb-4 flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 font-semibold">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleCreateTrip} className="space-y-4">
              
              {/* Trip Title */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Trip Title</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Solo Backpacking in Pondicherry"
                  value={newTripData.title}
                  onChange={handleFormChange}
                  className="w-full glass-input text-xs"
                  required
                />
              </div>

              {/* Destination */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Destination</label>
                <input
                  type="text"
                  name="destination"
                  placeholder="e.g. Pondicherry, India"
                  value={newTripData.destination}
                  onChange={handleFormChange}
                  className="w-full glass-input text-xs"
                  required
                />
              </div>

              {/* Start & End Dates flex row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={newTripData.startDate}
                    onChange={handleFormChange}
                    className="w-full glass-input text-xs"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={newTripData.endDate}
                    onChange={handleFormChange}
                    className="w-full glass-input text-xs"
                    required
                  />
                </div>
              </div>

              {/* Budget input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Trip Budget (₹)</label>
                <input
                  type="number"
                  name="budget"
                  min="0"
                  placeholder="e.g. 15000"
                  value={newTripData.budget}
                  onChange={handleFormChange}
                  className="w-full glass-input text-xs"
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-6 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-slate-400 font-semibold text-xs transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={modalLoading}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                >
                  {modalLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-dark" />
                      Creating...
                    </>
                  ) : (
                    'Confirm Trip'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
