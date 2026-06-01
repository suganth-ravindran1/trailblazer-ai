import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldAlert, Sparkles, UtensilsCrossed, Landmark, Wallet, CheckCircle, Quote } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      title: 'AI Itinerary Generator',
      desc: 'Wanderlog-style custom planners built in seconds. Powered by Gemini to maximize adventure within budget.',
      icon: Sparkles,
      color: 'text-brand-primary border-brand-primary/20 bg-brand-primary/5',
    },
    {
      title: 'Budget Food Finder',
      desc: 'Find premium street food and hidden local diners filtered by cost thresholds (e.g. under ₹100).',
      icon: UtensilsCrossed,
      color: 'text-brand-secondary border-brand-secondary/20 bg-brand-secondary/5',
    },
    {
      title: 'Solo Safety Assistant',
      desc: 'Real-time safety grades, scam reports, emergency clinics, and direct police coordinates for total security.',
      icon: ShieldAlert,
      color: 'text-rose-400 border-rose-500/20 bg-rose-500/5',
    },
    {
      title: 'Budget Hostel Discover',
      desc: 'Connect with dormitories, shared rooms, and hostels with verified ratings specifically from solo travelers.',
      icon: Landmark,
      color: 'text-brand-accent border-brand-accent/20 bg-brand-accent/5',
    },
    {
      title: 'Expense Tracker',
      desc: 'Smart, category-coded transaction logs showing remaining budgets and real-time AI savings opportunities.',
      icon: Wallet,
      color: 'text-amber-400 border-amber-500/20 bg-amber-500/5',
    },
    {
      title: 'Solo AI Chat Assistant',
      desc: 'A dedicated AI companion trained specifically on transportation, itineraries, and local logistics.',
      icon: Compass,
      color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
    },
  ];

  const testimonials = [
    {
      quote: 'SoloTravel AI gave me a day-by-day Goa plan under ₹12,000 including scooter rentals and hostel bookings. Highly recommended!',
      author: 'Aarav Sharma',
      role: 'Adventure Backpacker',
      avatar: 'A'
    },
    {
      quote: 'The Area Safety grades and live hospitals lists gave me absolute peace of mind during my solo weekend in Bangalore.',
      author: 'Priya Patel',
      role: 'Digital Nomad',
      avatar: 'P'
    },
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden">
      
      {/* Background Neon Grids */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-[20%] left-[10%] h-[300px] w-[300px] rounded-full bg-brand-accent/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] h-[400px] w-[400px] rounded-full bg-brand-primary/10 blur-[150px]" />
      </div>

      {/* Landing Navbar */}
      <header className="relative z-10 w-full px-6 md:px-12 py-5 flex items-center justify-between border-b border-white/5 bg-brand-dark/20 backdrop-blur-sm">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark font-extrabold shadow-neon-glow">
            ST
          </div>
          <span className="font-display font-extrabold text-sm tracking-widest text-slate-100">
            SOLOTRAVEL AI
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-xs font-semibold text-brand-muted hover:text-slate-200 transition-all">
            Sign In
          </Link>
          <Link to="/register" className="px-4 py-2 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark text-xs font-bold tracking-wide hover:scale-105 transition-all shadow-glass-glow">
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-grow py-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-xs text-brand-primary font-medium tracking-wide mb-6 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Wanderlog + Gemini AI + Solo Intel Integration</span>
        </div>

        <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl tracking-tight leading-tight max-w-4xl text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400">
          Your Personal AI Companion For <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">Solo Budget Travel</span>
        </h1>
        
        <p className="mt-6 text-sm sm:text-lg max-w-2xl text-slate-400 font-medium">
          Plan smarter. Travel cheaper. Explore safer. Join thousands of solo adventurers mapping out safety scores, budgeting food under ₹100, and creating instant schedules.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-bold text-sm tracking-wide shadow-neon-glow hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
            Plan My Trip
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/login" className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel border border-white/10 text-slate-300 font-semibold text-sm hover:bg-white/5 transition-all">
            Explore Demo Dashboard
          </Link>
        </div>

        {/* Brand Showcase Metrics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl p-6 rounded-2xl glass-panel">
          <div className="flex flex-col items-center border-r border-white/5 last:border-0">
            <span className="font-display font-extrabold text-2xl md:text-3xl text-brand-primary">10k+</span>
            <span className="text-[10px] uppercase font-bold text-brand-muted tracking-widest mt-1">Trips Created</span>
          </div>
          <div className="flex flex-col items-center border-r border-white/5 last:border-0">
            <span className="font-display font-extrabold text-2xl md:text-3xl text-brand-accent">45+</span>
            <span className="text-[10px] uppercase font-bold text-brand-muted tracking-widest mt-1">Destinations</span>
          </div>
          <div className="flex flex-col items-center border-r border-white/5 last:border-0">
            <span className="font-display font-extrabold text-2xl md:text-3xl text-brand-secondary">98%</span>
            <span className="text-[10px] uppercase font-bold text-brand-muted tracking-widest mt-1">Safety Index</span>
          </div>
          <div className="flex flex-col items-center border-r border-white/5 last:border-0">
            <span className="font-display font-extrabold text-2xl md:text-3xl text-amber-400">₹2.4M</span>
            <span className="text-[10px] uppercase font-bold text-brand-muted tracking-widest mt-1">Traveler Savings</span>
          </div>
        </div>

        {/* Features Grid */}
        <section className="mt-32 w-full">
          <div className="text-center mb-16">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-200">
              Designed For Solo Explored Journeys
            </h2>
            <p className="text-brand-muted text-xs md:text-sm mt-3">
              Explore professional features layered with local crowd predictions and scam guides.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feat) => (
              <div key={feat.title} className="p-6 rounded-2xl glass-panel glass-panel-hover text-left flex flex-col items-start gap-4">
                <div className={`p-3 rounded-xl border ${feat.color}`}>
                  <feat.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-200">{feat.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mt-32 w-full max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl text-slate-200">
              Trusted by Solo Backpacker Teams
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((test) => (
              <div key={test.author} className="p-8 rounded-2xl glass-panel text-left flex flex-col justify-between gap-6 relative">
                <Quote className="absolute top-4 right-6 h-8 w-8 text-brand-primary/10" />
                <p className="text-slate-300 text-xs italic leading-relaxed">{test.quote}</p>
                <div className="flex items-center gap-3 mt-4 border-t border-white/5 pt-4">
                  <div className="h-8 w-8 rounded-full bg-brand-primary text-brand-dark font-bold flex items-center justify-center text-xs">
                    {test.avatar}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{test.author}</h4>
                    <span className="text-[10px] text-brand-muted">{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Area */}
        <section className="mt-32 w-full py-12 rounded-3xl glass-panel border border-brand-primary/20 bg-gradient-to-tr from-brand-dark to-brand-primary/10 relative overflow-hidden flex flex-col items-center justify-center text-center p-8 max-w-4xl">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-brand-primary/10 blur-[80px]" />
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-slate-100 leading-tight">
            Stop Guessing. Start Packing.
          </h2>
          <p className="mt-4 text-xs md:text-sm text-slate-400 max-w-md">
            Create your account today and map your budget travel itineraries with Gemini Solo Travel Intelligence.
          </p>
          <Link to="/register" className="mt-8 px-8 py-3.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-bold text-xs tracking-wide shadow-neon-glow hover:scale-105 transition-all">
            Create Free Account
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-8 border-t border-white/5 text-center bg-brand-dark/10 backdrop-blur-sm">
        <span className="text-[10px] text-brand-muted uppercase font-bold tracking-widest">
          © 2026 SoloTravel AI. Premium Startup Project. All Rights Reserved.
        </span>
      </footer>
    </div>
  );
};

export default LandingPage;
