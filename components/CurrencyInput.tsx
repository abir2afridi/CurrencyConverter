import React, { useState, useRef, useEffect, useMemo } from 'react';
import { SUPPORTED_CURRENCIES } from '../constants';

interface CurrencyInputProps {
  label: string;
  amount: number;
  currency: string;
  onAmountChange?: (amount: number) => void;
  onCurrencyChange: (currency: string) => void;
  readonly?: boolean;
}

const CurrencyInput: React.FC<CurrencyInputProps> = ({
  label,
  amount,
  currency,
  onAmountChange,
  onCurrencyChange,
  readonly = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens and reset search when closed
  useEffect(() => {
    if (isOpen) {
      // Small timeout to allow the element to mount
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    } else {
      setSearchQuery('');
    }
  }, [isOpen]);

  const selectedCurrency = SUPPORTED_CURRENCIES.find(c => c.code === currency);

  const handleSelect = (code: string) => {
    onCurrencyChange(code);
    setIsOpen(false);
  };

  const getCountryName = (code: string) => {
    try {
      if (code.toLowerCase() === 'eu') return 'Eurozone';
      // Intl.DisplayNames handles most ISO country codes
      const name = new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase());
      return name || code.toUpperCase();
    } catch (e) {
      return code.toUpperCase();
    }
  };

  // Filter currencies based on search query
  const filteredCurrencies = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return SUPPORTED_CURRENCIES;

    return SUPPORTED_CURRENCIES.filter((c) => {
      const countryName = getCountryName(c.countryCode).toLowerCase();
      return (
        c.code.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query) ||
        countryName.includes(query)
      );
    });
  }, [searchQuery]);

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex justify-between items-end px-1">
        <label className="text-xs font-bold text-slate-500 dark:text-indigo-300/80 uppercase tracking-widest transition-colors duration-300">
          {label}
        </label>
      </div>
      
      <div className="glass-input rounded-2xl p-2 flex items-center relative group transition-all duration-300">
        
        {/* Custom Dropdown Trigger */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-2 rounded-xl px-3 py-3 outline-none transition-colors duration-300
              bg-white/50 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10
              border border-gray-200 dark:border-white/10 
              focus:ring-2 focus:ring-indigo-500/50"
          >
            {selectedCurrency && (
              <img 
                src={`https://flagcdn.com/w40/${selectedCurrency.countryCode}.png`}
                srcSet={`https://flagcdn.com/w80/${selectedCurrency.countryCode}.png 2x`}
                width="28"
                height="21"
                alt={selectedCurrency.name}
                className="rounded-md shadow-sm object-cover"
              />
            )}
            <span className="font-bold text-lg text-slate-800 dark:text-white tracking-wide">{currency}</span>
            <svg 
              className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 max-h-96 overflow-hidden rounded-xl z-50 shadow-2xl backdrop-blur-2xl
              bg-white/95 border-gray-200 
              dark:bg-[#020617]/95 dark:border-white/10 border flex flex-col">
              
              {/* Sticky Search Header */}
              <div className="p-3 border-b border-gray-100 dark:border-white/10 bg-white dark:bg-[#020617] sticky top-0 z-20">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    ref={searchInputRef}
                    type="text"
                    className="block w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-gray-50 dark:bg-white/5 border-none focus:ring-2 focus:ring-indigo-500/50 text-slate-800 dark:text-white placeholder-gray-400"
                    placeholder="Search country or currency..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Scrollable List */}
              <div className="overflow-y-auto custom-scrollbar flex-1">
                {filteredCurrencies.length > 0 ? (
                  filteredCurrencies.map((c) => (
                    <button
                      key={c.code}
                      onClick={() => handleSelect(c.code)}
                      className={`w-full flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors space-x-3 text-left
                        ${c.code === currency 
                          ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300' 
                          : 'text-slate-700 dark:text-gray-200'}
                      `}
                    >
                      <img 
                        src={`https://flagcdn.com/w40/${c.countryCode}.png`}
                        width="24" 
                        height="18"
                        alt={c.name}
                        className="rounded-sm shadow-sm opacity-80"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                          <span className="font-bold text-sm">{c.code}</span>
                          <span className="text-[10px] opacity-60 uppercase">{getCountryName(c.countryCode)}</span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-gray-500 truncate">{c.name}</div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-400 dark:text-gray-500 text-sm">
                    No currencies found for "{searchQuery}"
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Amount Input */}
        <input
          type="number"
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(parseFloat(e.target.value) || 0)}
          readOnly={readonly}
          className="w-full bg-transparent border-none focus:ring-0 text-right text-3xl font-bold placeholder-gray-400 outline-none transition-colors duration-300
            text-slate-800 dark:text-white"
          placeholder="0.00"
        />
      </div>

      {/* Selected Currency Details */}
      {selectedCurrency && (
        <div className="flex items-center justify-end px-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/50 animate-pulse"></span>
            <span className="text-[10px] font-medium tracking-widest uppercase text-slate-400 dark:text-indigo-300/60 font-mono">
              {selectedCurrency.name}
              <span className="mx-1.5 text-slate-300 dark:text-white/10">|</span>
              {getCountryName(selectedCurrency.countryCode)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencyInput;