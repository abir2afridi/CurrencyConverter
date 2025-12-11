import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CurrencyInput from './components/CurrencyInput';
import HistoryChart from './components/HistoryChart';
import { fetchExchangeRate, fetchHistoricalRates } from './services/currencyApi';
import { fetchCurrencyInsight } from './services/geminiApi';
import { ChartDataPoint } from './types';
import { SUPPORTED_CURRENCIES } from './constants';

// --- Icons ---
const SwapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 00-1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-green-500 dark:text-green-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-4 h-4 transition-all duration-300 ${filled ? "text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" : "text-slate-400 dark:text-indigo-400 hover:text-indigo-600 dark:hover:text-white"}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
  </svg>
);

const App: React.FC = () => {
  // --- State ---
  // Theme state: default to dark
  const [isDark, setIsDark] = useState<boolean>(true);

  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [historicalData, setHistoricalData] = useState<ChartDataPoint[]>([]);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Initialize favorites from localStorage
  const [favorites, setFavorites] = useState<Array<{base: string, target: string}>>(() => {
    try {
      const saved = localStorage.getItem('lumina_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse favorites", e);
      return [];
    }
  });

  // --- Theme Effect ---
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // --- Computed ---
  const convertedAmount = exchangeRate ? (amount * exchangeRate).toFixed(2) : '...';
  const inverseRate = exchangeRate ? (1 / exchangeRate).toFixed(4) : '...';
  
  const fromFlag = SUPPORTED_CURRENCIES.find(c => c.code === fromCurrency)?.countryCode;
  const toFlag = SUPPORTED_CURRENCIES.find(c => c.code === toCurrency)?.countryCode;

  const isCurrentFavorite = favorites.some(f => f.base === fromCurrency && f.target === toCurrency);

  // --- Handlers ---
  const toggleTheme = () => setIsDark(prev => !prev);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Parallel Fetch
      const [rate, history] = await Promise.all([
        fetchExchangeRate(fromCurrency, toCurrency),
        fetchHistoricalRates(fromCurrency, toCurrency)
      ]);
      setExchangeRate(rate);
      setHistoricalData(history);
      setAiInsight(null); // Reset AI on currency change
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [fromCurrency, toCurrency]);

  const handleGetInsight = async () => {
    setIsAiLoading(true);
    const insight = await fetchCurrencyInsight(fromCurrency, toCurrency);
    setAiInsight(insight);
    setIsAiLoading(false);
  };

  const handleCopyRate = () => {
    if (!exchangeRate) return;
    const text = `1 ${fromCurrency} = ${exchangeRate.toFixed(5)} ${toCurrency}`;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleToggleFavorite = () => {
    let newFavs;
    if (isCurrentFavorite) {
      newFavs = favorites.filter(f => !(f.base === fromCurrency && f.target === toCurrency));
    } else {
      newFavs = [...favorites, { base: fromCurrency, target: toCurrency }];
    }
    setFavorites(newFavs);
    localStorage.setItem('lumina_favorites', JSON.stringify(newFavs));
  };

  const loadFavorite = (base: string, target: string) => {
    setFromCurrency(base);
    setToCurrency(target);
  };

  const removeFavorite = (e: React.MouseEvent, base: string, target: string) => {
    e.stopPropagation();
    const newFavs = favorites.filter(f => !(f.base === base && f.target === target));
    setFavorites(newFavs);
    localStorage.setItem('lumina_favorites', JSON.stringify(newFavs));
  };

  // --- Effects ---
  useEffect(() => {
    loadData();
  }, [fromCurrency, toCurrency, loadData]);

  return (
    <div className="min-h-screen relative z-10 font-inter flex flex-col">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      {/* Main Content Area */}
      <div className="flex-grow flex items-center justify-center py-12 px-4 pt-24">
        
        {/* Main Glass Card */}
        <div className="w-full max-w-5xl glass-panel rounded-3xl p-1 md:p-8 flex flex-col md:flex-row gap-8 animate-fade-in-up">
          
          {/* Left Column: Controls */}
          <div className="flex-1 p-6 md:p-4">
            <header className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold font-['Orbitron'] text-slate-800 dark:text-gray-100 drop-shadow-sm flex items-center gap-3 transition-colors duration-300">
                <span className="w-1.5 h-8 bg-indigo-500 rounded-full shadow-[0_0_10px_#6366f1]"></span>
                EXCHANGE TERMINAL
              </h2>
              <p className="text-slate-500 dark:text-indigo-200/80 mt-2 text-xs tracking-widest uppercase pl-5 font-mono transition-colors duration-300">
                Real-time Global Markets
              </p>
            </header>

            <div className="space-y-6">
              <div className="relative">
                 <CurrencyInput
                    label="Selling"
                    amount={amount}
                    currency={fromCurrency}
                    onAmountChange={setAmount}
                    onCurrencyChange={setFromCurrency}
                  />
                  
                  {/* Floating Swap Button */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 mt-3">
                    <button 
                      onClick={handleSwap}
                      className="p-3 rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-500/50 hover:bg-indigo-500 hover:rotate-180 transition-all duration-300 border-4 border-[#f8fafc] dark:border-[#0f172a]"
                    >
                      <SwapIcon />
                    </button>
                  </div>

                  <div className="mt-4">
                    <CurrencyInput
                      label="Buying"
                      amount={exchangeRate ? parseFloat(convertedAmount) : 0}
                      currency={toCurrency}
                      onCurrencyChange={setToCurrency}
                      readonly={true}
                    />
                  </div>
              </div>

              {/* Live Rate Pill */}
              {exchangeRate && (
                <div className="flex justify-between items-center text-xs font-mono rounded-lg p-3 relative group transition-colors duration-300
                  bg-white/50 border border-gray-200 text-slate-600 hover:bg-white
                  dark:text-indigo-200 dark:bg-white/5 dark:border-white/5 dark:hover:bg-white/10
                ">
                  <span className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full mr-2 animate-pulse shadow-[0_0_5px_#4ade80]"></span>
                    LIVE RATE
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 dark:text-white">1 {fromCurrency} ≈ {exchangeRate.toFixed(4)} {toCurrency}</span>
                    
                    {/* Copy Button */}
                    <button
                      onClick={handleCopyRate}
                      className="p-1.5 rounded-md transition-colors relative group ml-1
                        hover:bg-gray-100 text-slate-400 hover:text-indigo-600
                        dark:hover:bg-white/10 dark:text-indigo-400 dark:hover:text-white"
                      title="Copy Rate"
                    >
                       {isCopied ? <CheckIcon /> : <CopyIcon />}
                       {isCopied && (
                         <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/90 text-white text-[10px] px-2 py-1 rounded shadow-lg animate-fade-in-up whitespace-nowrap z-20 border border-white/10">
                           Copied!
                         </span>
                       )}
                    </button>
                    
                    {/* Favorite Toggle */}
                    <button
                      onClick={handleToggleFavorite}
                      className="p-1.5 rounded-md transition-colors ml-1
                        hover:bg-gray-100 dark:hover:bg-white/10"
                      title={isCurrentFavorite ? "Remove from Favorites" : "Add to Favorites"}
                    >
                      <StarIcon filled={isCurrentFavorite} />
                    </button>
                  </div>
                </div>
              )}
              
              {/* AI Action */}
              <button
                onClick={handleGetInsight}
                disabled={isAiLoading}
                className="w-full glass-button mt-4 py-4 rounded-xl flex items-center justify-center font-bold tracking-wide uppercase group relative overflow-hidden text-white"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative z-10 flex items-center">
                  {isAiLoading ? (
                    <span className="animate-spin mr-2">✦</span>
                  ) : (
                    <SparklesIcon />
                  )}
                  <span className="ml-2 group-hover:text-indigo-100 transition-colors font-['Orbitron']">
                    {isAiLoading ? 'Analyzing Market...' : 'Generate AI Insight'}
                  </span>
                </div>
              </button>

              {/* Favorites / Quick Access Section */}
              {favorites.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-white/5 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                   <h4 className="text-[10px] font-bold text-slate-400 dark:text-indigo-400/80 uppercase tracking-widest mb-3 flex items-center gap-2 transition-colors duration-300">
                     <span className="w-1 h-1 bg-indigo-500 rounded-full"></span>
                     Saved Terminals
                   </h4>
                   <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                     {favorites.map((fav, idx) => (
                       <div 
                          key={`${fav.base}-${fav.target}-${idx}`}
                          onClick={() => loadFavorite(fav.base, fav.target)}
                          className={`
                             flex items-center space-x-2 px-3 py-2 rounded-lg border cursor-pointer transition-all duration-200 group relative overflow-hidden
                             hover:-translate-y-0.5 hover:shadow-md
                             ${(fav.base === fromCurrency && fav.target === toCurrency) 
                               ? 'bg-indigo-100/50 border-indigo-400/50 text-indigo-700 dark:bg-indigo-500/20 dark:border-indigo-500/40 dark:text-indigo-200 shadow-[0_0_10px_rgba(99,102,241,0.2)]' 
                               : 'bg-white/40 border-gray-200 text-slate-500 hover:bg-white hover:text-indigo-600 dark:bg-white/5 dark:border-white/5 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:border-indigo-500/30 dark:hover:text-indigo-300'}
                          `}
                       >
                          {/* Visual Indicator: Yellow Star Icon */}
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-yellow-400 drop-shadow-sm">
                            <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
                          </svg>

                          <span className="font-bold text-xs">{fav.base}/{fav.target}</span>
                          <button 
                             onClick={(e) => removeFavorite(e, fav.base, fav.target)}
                             className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 hover:text-red-500 dark:hover:text-red-400 rounded-full transition-all"
                             title="Remove"
                          >
                             <TrashIcon />
                          </button>
                       </div>
                     ))}
                   </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Visuals & Stats */}
          <div className="flex-1 rounded-2xl p-6 flex flex-col relative overflow-hidden backdrop-blur-sm transition-colors duration-300
            bg-white/40 border border-gray-200
            dark:bg-[#020617]/40 dark:border-white/5">
            
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

            {/* Result Highlight Card */}
            <div className="relative z-10 mb-6 text-center py-8">
              <div className="flex items-center justify-center space-x-6 mb-4">
                 {fromFlag && <img src={`https://flagcdn.com/w80/${fromFlag}.png`} className="w-12 h-9 rounded shadow-lg transform -rotate-6 opacity-80 group-hover:opacity-100 transition-opacity" alt={fromCurrency}/>}
                 <div className="text-gray-400 dark:text-gray-600 font-mono text-xl">→</div>
                 {toFlag && <img src={`https://flagcdn.com/w80/${toFlag}.png`} className="w-12 h-9 rounded shadow-lg transform rotate-6 opacity-80 group-hover:opacity-100 transition-opacity" alt={toCurrency}/>}
              </div>
              <div className="flex items-baseline justify-center gap-2">
                <div className="text-5xl md:text-6xl font-bold text-slate-800 dark:text-white tracking-tighter drop-shadow-sm dark:drop-shadow-[0_0_25px_rgba(255,255,255,0.15)] font-['Orbitron'] transition-colors duration-300">
                  {exchangeRate ? (amount * exchangeRate).toFixed(2) : '---'}
                </div>
                <span className="text-xl text-indigo-500 dark:text-indigo-400 font-normal font-mono">{toCurrency}</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-indigo-300/60 mt-3 font-mono tracking-wide">
                1 {toCurrency} = {inverseRate} {fromCurrency}
              </div>
            </div>

            {/* AI Insight Box */}
            {aiInsight && (
              <div className="mb-6 p-4 rounded-xl animate-fade-in text-sm leading-relaxed shadow-inner relative backdrop-blur-md transition-colors duration-300
                bg-indigo-50/80 border border-indigo-200 text-slate-700
                dark:bg-indigo-950/30 dark:border-indigo-500/30 dark:text-indigo-100/90">
                 <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-l-xl shadow-[0_0_10px_#6366f1]"></div>
                 <div className="flex items-start">
                   <div className="mt-1 mr-3 text-indigo-500 dark:text-indigo-400"><SparklesIcon /></div>
                   <div>
                     <h4 className="font-bold text-indigo-600 dark:text-indigo-300 mb-1 uppercase text-xs tracking-wider">AI Market Analysis</h4>
                     {aiInsight}
                   </div>
                 </div>
              </div>
            )}

            {/* Chart Component */}
            <div className="flex-grow">
              <HistoryChart 
                data={historicalData} 
                base={fromCurrency} 
                target={toCurrency} 
                isLoading={isLoading} 
                isDark={isDark}
              />
            </div>

            {/* Decor element */}
            <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
          </div>

        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default App;