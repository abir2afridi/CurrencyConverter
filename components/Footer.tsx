import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-white/5 bg-white/30 dark:bg-[#020617]/50 backdrop-blur-md mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-white">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
              </div>
              <span className="text-lg font-bold font-['Orbitron'] tracking-wider text-slate-800 dark:text-gray-100">
                LUMINA
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-gray-400 leading-relaxed">
              Advanced financial analytics and real-time currency exchange for the modern digital economy.
            </p>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-bold text-slate-800 dark:text-gray-100 mb-4 font-['Orbitron'] text-sm tracking-wider">Product</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Exchange</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Markets</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">API Access</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-800 dark:text-gray-100 mb-4 font-['Orbitron'] text-sm tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Contact</a></li>
            </ul>
          </div>

           <div>
            <h4 className="font-bold text-slate-800 dark:text-gray-100 mb-4 font-['Orbitron'] text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400 dark:text-gray-500">
            © {new Date().getFullYear()} Lumina Financial Protocol. All rights reserved.
          </p>
          <div className="flex gap-4">
             <a href="#" className="text-slate-400 hover:text-indigo-600 dark:hover:text-gray-300 transition-colors text-xs font-bold uppercase tracking-wider">Twitter</a>
             <a href="#" className="text-slate-400 hover:text-indigo-600 dark:hover:text-gray-300 transition-colors text-xs font-bold uppercase tracking-wider">GitHub</a>
             <a href="#" className="text-slate-400 hover:text-indigo-600 dark:hover:text-gray-300 transition-colors text-xs font-bold uppercase tracking-wider">Discord</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;