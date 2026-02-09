import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Newspaper, TrendingUp, Clock, AlertCircle, Calculator, Info } from 'lucide-react';

const App = () => {
  const [prices, setPrices] = useState({ gold: 0, silver: 0, platinum: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Calculator State
  const [weight, setWeight] = useState(10);
  const [purity, setPurity] = useState(24); // 24, 22, or 18

  const API_KEY = import.meta.env.VITE_API_KEY;
  const URL = `https://api.metals.dev/v1/latest?api_key=${API_KEY}&currency=INR&unit=g`;

  const fetchPrices = async () => {
    try {
      const response = await axios.get(URL);
      setPrices({
        gold: response.data.metals.gold,
        silver: response.data.metals.silver,
        platinum: response.data.metals.platinum,
        updated: new Date().toLocaleTimeString()
      });
      setLoading(false);
    } catch (err) {
      setError("Market data sync failed. Checking connection...");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, []);

  // Calculation Logic
  const getPurityPrice = () => {
    const basePrice = prices.gold;
    return (basePrice * (purity / 24)).toFixed(2);
  };

  const calculateTotal = () => {
    return (getPurityPrice() * weight).toLocaleString('en-IN');
  };

  if (loading) return <div className="flex h-screen items-center justify-center font-black animate-pulse text-2xl">SYNCING WITH GLOBAL MARKETS...</div>;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 font-sans">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto border-b-8 border-black pb-4 mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">The Commodity Daily</h1>
          <div className="flex items-center gap-4 mt-4">
            <span className="bg-black text-white px-2 py-1 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span> LIVE FEED
            </span>
            <p className="text-sm font-bold text-slate-500 flex items-center gap-2">
              <Newspaper size={16} /> VOL. 01 • INDIA EDITION
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT: MAIN PRICE HEADLINE */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(255,191,0,1)]">
            <div className="flex justify-between items-start mb-6">
              <span className="bg-yellow-400 text-black px-4 py-1 text-sm font-black uppercase border-2 border-black">Spotlight</span>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Market Timestamp</p>
                <p className="font-mono font-bold flex items-center gap-2 justify-end"><Clock size={16}/> {prices.updated}</p>
              </div>
            </div>
            <h2 className="text-5xl font-black mb-6 leading-tight">Gold Standard: 24K Rates Surge in Indian Markets</h2>
            <div className="bg-slate-900 text-white p-10 flex justify-between items-center rounded-sm">
              <div>
                <p className="text-yellow-400 text-sm font-bold uppercase tracking-widest mb-2">Price Per Gram (24K)</p>
                <p className="text-7xl font-black">₹{prices.gold.toFixed(2)}</p>
              </div>
              <TrendingUp size={64} className="text-green-400 opacity-50" />
            </div>
          </div>

          {/* SECONDARY MATERIALS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(148,163,184,1)]">
              <h3 className="text-xl font-black border-b-4 border-black pb-2 mb-4 uppercase">Silver / Gram</h3>
              <p className="text-4xl font-black">₹{prices.silver.toFixed(2)}</p>
            </div>
            <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(51,65,85,1)]">
              <h3 className="text-xl font-black border-b-4 border-black pb-2 mb-4 uppercase">Platinum / Gram</h3>
              <p className="text-4xl font-black">₹{prices.platinum.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* RIGHT: INTERACTIVE CALCULATOR */}
        <div className="space-y-8">
          <section className="bg-white border-4 border-black p-6 sticky top-8">
            <div className="flex items-center gap-2 mb-6 border-b-4 border-black pb-2">
              <Calculator size={24} strokeWidth={3} />
              <h3 className="text-2xl font-black uppercase">Purchase Estimator</h3>
            </div>

            <div className="space-y-6">
              {/* Purity Switcher */}
              <div>
                <label className="text-xs font-black uppercase mb-3 block text-slate-500">Select Purity</label>
                <div className="grid grid-cols-3 gap-2">
                  {[24, 22, 18].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPurity(p)}
                      className={`py-2 font-black border-2 border-black transition-all ${purity === p ? 'bg-black text-white' : 'bg-white hover:bg-slate-100'}`}
                    >
                      {p}K
                    </button>
                  ))}
                </div>
              </div>

              {/* Weight Input */}
              <div>
                <label className="text-xs font-black uppercase mb-3 block text-slate-500">Enter Weight (Grams)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full border-4 border-black p-4 text-2xl font-black focus:outline-none focus:bg-yellow-50"
                />
              </div>

              {/* Total Display */}
              <div className="bg-yellow-400 border-4 border-black p-6 text-center">
                <p className="text-xs font-black uppercase mb-1">Estimated Total Price</p>
                <p className="text-4xl font-black">₹{calculateTotal()}</p>
                <p className="text-[10px] font-bold mt-2 flex items-center justify-center gap-1 opacity-70">
                  <Info size={10} /> EXCLUDES GST & MAKING CHARGES
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto mt-20 py-8 border-t-4 border-black text-center">
        <p className="text-sm font-black uppercase tracking-widest text-slate-400 italic">
          Designed for College Project Showcase • Data via Metals.dev API
        </p>
      </footer>
    </div>
  );
};

export default App;