import React from 'react';

// Icons
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-amber-400">
    <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM4.045 6.166a.75.75 0 011.06-1.06l1.591 1.59a.75.75 0 11-1.061 1.061l-1.59-1.59z" />
  </svg>
);

const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-indigo-300">
    <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clipRule="evenodd" />
  </svg>
);

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b transition-colors duration-300 
      bg-white/80 border-gray-200 
      dark:bg-[#020617]/80 dark:border-white/5 
      backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 border border-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-['Orbitron'] tracking-wider text-slate-800 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors leading-none">
                LUMINA
              </span>
              <span className="text-[8px] font-bold text-slate-500 dark:text-indigo-400/80 uppercase tracking-[0.3em] leading-tight mt-1">
                Finance Protocol
              </span>
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center bg-gray-100/50 dark:bg-white/5 rounded-full px-2 p-1 border border-gray-200 dark:border-white/5 backdrop-blur-md transition-colors duration-300">
            {['Exchange', 'Markets', 'Portfolio', 'Insights'].map((item, index) => (
              <a 
                key={item} 
                href="#" 
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 font-['Orbitron']
                  ${index === 0 
                    ? 'text-white bg-indigo-600 shadow-md shadow-indigo-500/20' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5'}
                `}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            
            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleTheme}
              className="relative w-14 h-8 rounded-full bg-gray-200 dark:bg-white/5 border border-gray-300 dark:border-white/10 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              aria-label="Toggle Dark Mode"
            >
              <div className="absolute inset-0 flex items-center justify-between px-1.5">
                <SunIcon />
                <MoonIcon />
              </div>
              <div 
                className={`absolute top-1 left-1 w-5.5 h-5.5 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-spring ${isDark ? 'translate-x-6' : 'translate-x-0'}`}
              ></div>
            </button>

            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-500/5 border border-emerald-500/10">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-mono">System Online</span>
            </div>
            
            <button className="flex items-center gap-2 p-1 pl-2 pr-4 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-all group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                JD
              </div>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-white">Connect</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;