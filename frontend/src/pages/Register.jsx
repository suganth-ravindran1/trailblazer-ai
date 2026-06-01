import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Globe, Plane, AlertTriangle, Loader2, ArrowRight, ArrowLeft, Check } from 'lucide-react';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    country: '',
    age: 24,
    travelStyle: 'Solo Explorer',
    interests: [],
    budgetPreference: 'Medium'
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const travelStyles = ['Backpacker', 'Adventure', 'Luxury', 'Digital Nomad', 'Solo Explorer'];
  const budgetPrefs = ['Low', 'Medium', 'High'];
  const interestOptions = ['Beaches', 'Mountains', 'Historical', 'Spiritual', 'Adventure', 'Wildlife', 'Food Tourism'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleInterestToggle = (interest) => {
    let updatedInterests = [...formData.interests];
    if (updatedInterests.includes(interest)) {
      updatedInterests = updatedInterests.filter(i => i !== interest);
    } else {
      updatedInterests.push(interest);
    }
    setFormData({ ...formData, interests: updatedInterests });
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill in Name, Email and Password');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }
    }
    setError('');
    setStep(step + 1);
  };

  const prevStep = () => {
    setError('');
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await register(formData);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-brand-dark overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-[10%] left-[20%] h-[400px] w-[400px] rounded-full bg-brand-accent/25 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[20%] h-[400px] w-[400px] rounded-full bg-brand-primary/20 blur-[140px]" />
      </div>

      <div className="relative z-10 w-full max-w-xl p-8 rounded-2xl glass-panel shadow-glass">
        
        {/* Header Title */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent text-brand-dark font-extrabold shadow-neon-glow hover:scale-105 transition-all">
              <Plane className="h-5.5 w-5.5 rotate-45" />
            </div>
            <span className="font-display font-extrabold text-sm tracking-widest text-slate-100">
              SOLOTRAVEL AI
            </span>
          </Link>
          <p className="text-xs text-brand-muted font-medium">Step {step} of 2 — Personalizing Your Solo Journey</p>

          {/* Stepper Dots */}
          <div className="flex gap-2 mt-4">
            <div className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step >= 1 ? 'bg-brand-primary' : 'bg-white/10'}`} />
            <div className={`h-1.5 w-8 rounded-full transition-all duration-300 ${step >= 2 ? 'bg-brand-primary' : 'bg-white/10'}`} />
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-6 flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 font-semibold">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          {/* STEP 1: ACCOUNT CREDENTIALS */}
          {step === 1 && (
            <div className="flex flex-col gap-4">
              
              {/* Full Name input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-brand-muted" />
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full glass-input pl-10 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Email address input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-brand-muted" />
                  <input
                    type="email"
                    name="email"
                    placeholder="you@domain.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full glass-input pl-10 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Password input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-brand-muted" />
                  <input
                    type="password"
                    name="password"
                    placeholder="Min 6 characters"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full glass-input pl-10 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Country and Age flex row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Country
                  </label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3.5 h-4 w-4 text-brand-muted" />
                    <input
                      type="text"
                      name="country"
                      placeholder="e.g. India"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full glass-input pl-10 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    min="18"
                    max="120"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full glass-input text-sm"
                  />
                </div>
              </div>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextStep}
                className="w-full mt-4 px-6 py-3.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-wider hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                Continue Setup
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* STEP 2: PROFILE PROFILE DETAILS */}
          {step === 2 && (
            <div className="flex flex-col gap-5">
              
              {/* Travel Style Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Select Your Travel Style
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {travelStyles.map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setFormData({ ...formData, travelStyle: style })}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        formData.travelStyle === style
                          ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                          : 'border-white/5 bg-white/5 text-brand-muted hover:border-white/10 hover:text-slate-200'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Preference Selector */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Select Budget Preference
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {budgetPrefs.map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => setFormData({ ...formData, budgetPreference: pref })}
                      className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        formData.budgetPreference === pref
                          ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                          : 'border-white/5 bg-white/5 text-brand-muted hover:border-white/10'
                      }`}
                    >
                      {pref} Range
                    </button>
                  ))}
                </div>
              </div>

              {/* Favorite Categories / Interests Checkbox List */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Select Your Favorite Travel Categories ({formData.interests.length} selected)
                </label>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((interest) => {
                    const isSelected = formData.interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleInterestToggle(interest)}
                        className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'border-brand-primary bg-brand-primary/15 text-brand-primary'
                            : 'border-white/5 bg-white/5 text-brand-muted hover:text-slate-200'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3 shrink-0" />}
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center gap-4 mt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-3.5 rounded-xl glass-panel border border-white/10 text-slate-300 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-grow px-6 py-3.5 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary text-brand-dark font-extrabold text-xs uppercase tracking-wider hover:brightness-105 hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-brand-dark" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      Complete Signup
                      <Plane className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="mt-8 border-t border-white/5 pt-6 text-center">
          <span className="text-xs text-brand-muted">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-primary hover:text-brand-secondary transition-all">
              Sign In
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;
