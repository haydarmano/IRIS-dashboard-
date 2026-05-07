import React from 'react';

export default function Header({ lang, setLang }) {
  return (
    <header className="bg-gradient-to-r from-blue-800 to-blue-600 text-white shadow-lg">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 rounded-xl p-2.5">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">IRIS Dashboard</h1>
            <p className="text-blue-200 text-sm">
              {lang === 'en'
                ? 'Incident Reporting & Information System — Risk Management'
                : 'نظام الإبلاغ عن الحوادث وإدارة المخاطر'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right text-sm text-blue-200 hidden md:block">
            <div>Powered by IRIS</div>
            <div className="text-xs opacity-70">Hospital Risk Management Platform</div>
          </div>
          <button
            onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}
            className="bg-white/20 hover:bg-white/30 transition-colors rounded-lg px-3 py-1.5 text-sm font-medium border border-white/30"
          >
            {lang === 'en' ? 'العربية' : 'English'}
          </button>
        </div>
      </div>
    </header>
  );
}
