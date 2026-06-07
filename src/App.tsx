/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calculator as CalcIcon, 
  Layers, 
  DollarSign, 
  BookOpen, 
  Sun, 
  Moon, 
  Clock, 
  HelpCircle,
  TrendingUp,
  Globe2,
  Bookmark
} from 'lucide-react';
import Calculator from './components/Calculator';
import UnitConverter from './components/UnitConverter';
import CurrencyConverter from './components/CurrencyConverter';
import HeritageGuide from './components/HeritageGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<'calc' | 'units' | 'currency' | 'guide'>('units');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [utcTime, setUtcTime] = useState<Date>(new Date());
  
  // Bridge state: passed from Calculator when user clicks "Tolak nilai ke Penukar"
  const [calculatorValueStr, setCalculatorValueStr] = useState<number | null>(null);

  // Live ticking UTC Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setUtcTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync dark theme class on the document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Handle value received from calculator
  const handleReceiveValue = (val: number) => {
    setCalculatorValueStr(val);
    
    // Auto switch to units or currency, depending on where user came from, or defaults to units
    if (activeTab === 'calc' || activeTab === 'guide') {
      setActiveTab('units');
    }
    
    // Quick success flash alert
    const banner = document.getElementById('calc-alert-bridge');
    if (banner) {
      banner.classList.remove('opacity-0');
      setTimeout(() => {
        banner.classList.add('opacity-0');
      }, 3500);
    }
  };

  return (
    <div id="main-frame" className="min-h-screen flex flex-col font-sans bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Dynamic Header */}
      <header id="app-header" className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-850 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo & Subtitle */}
          <div id="header-brand" className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <span className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white shadow-sm block">
                <CalcIcon size={20} />
              </span>
              <div>
                <h1 className="font-display font-black text-xl tracking-tight text-slate-900 dark:text-white leading-none">
                  KIRA-KIRA <span className="text-emerald-600 dark:text-emerald-400 font-medium font-serif italic">Pro</span>
                </h1>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-slate-500 block mt-1.5">
                  Sistem Sukatan Warisan Bumi Malaysia & Nusantara
                </span>
              </div>
            </div>
          </div>

          {/* Clock, Status & Theme Control Panel */}
          <div id="control-panel" className="flex items-center flex-wrap justify-center gap-4 text-xs font-mono">
            {/* Live UTC Clock */}
            <div id="live-utc-clock" className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400">
              <Clock size={13} className="text-emerald-600 dark:text-emerald-400" />
              <span>UTC: {utcTime.toISOString().replace('T', ' ').slice(0, 19)}</span>
            </div>

            {/* Light/Dark Toggle */}
            <button
              id="theme-toggler-btn"
              onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
              title={theme === 'light' ? 'Tukar ke Mod Malam' : 'Tukar ke Mod Siang'}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-emerald-500" />}
            </button>
          </div>

        </div>
      </header>

      {/* Main Container Workspace */}
      <main id="app-workspace" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        
        {/* Floating alerts banner for bridging data */}
        <div 
          id="calc-alert-bridge"
          className="opacity-0 transition-opacity duration-300 bg-emerald-600 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-4 shadow-md pointer-events-none"
        >
          <div className="flex items-center gap-1.5">
            <span className="font-bold">⚡ Berjaya!</span>
            <span>Nilai matematik dinilai telah dihantar dan diaktifkan di dalam penukar tradisional di bawah.</span>
          </div>
          <span className="text-[9px] uppercase tracking-wider font-mono px-2 py-0.5 bg-emerald-750 dark:bg-emerald-950/20 rounded">Aktif</span>
        </div>

        {/* Tab Selection Navigation */}
        <nav id="workspace-tabs" className="bg-slate-200/50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 p-1.5 rounded-2xl flex flex-wrap gap-1.5">
          
          <button
            id="tab-btn-units"
            onClick={() => setActiveTab('units')}
            className={`flex-1 min-w-[120px] py-3.5 px-4 rounded-xl font-display font-bold text-sm transition-all focus:outline-none flex items-center justify-center gap-2 cursor-pointer border ${
              activeTab === 'units'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50 shadow-sm'
                : 'bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/40 dark:hover:bg-slate-850/40'
            }`}
          >
            <Layers size={16} className="text-emerald-600 dark:text-emerald-450" />
            <span>Penukar Tradisional</span>
          </button>

          <button
            id="tab-btn-currency"
            onClick={() => setActiveTab('currency')}
            className={`flex-1 min-w-[120px] py-3.5 px-4 rounded-xl font-display font-bold text-sm transition-all focus:outline-none flex items-center justify-center gap-2 cursor-pointer border ${
              activeTab === 'currency'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50 shadow-sm'
                : 'bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/40 dark:hover:bg-slate-850/40'
            }`}
          >
            <DollarSign size={16} className="text-emerald-600 dark:text-emerald-450" />
            <span>Kadar Mata Wang</span>
          </button>

          <button
            id="tab-btn-calc"
            onClick={() => setActiveTab('calc')}
            className={`flex-1 min-w-[120px] py-3.5 px-4 rounded-xl font-display font-bold text-sm transition-all focus:outline-none flex items-center justify-center gap-2 cursor-pointer border ${
              activeTab === 'calc'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50 shadow-sm'
                : 'bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/40 dark:hover:bg-slate-850/40'
            }`}
          >
            <CalcIcon size={16} className="text-emerald-600 dark:text-emerald-450" />
            <span>Kalkulator Workspace</span>
          </button>

          <button
            id="tab-btn-guide"
            onClick={() => setActiveTab('guide')}
            className={`flex-1 min-w-[120px] py-3.5 px-4 rounded-xl font-display font-bold text-sm transition-all focus:outline-none flex items-center justify-center gap-2 cursor-pointer border ${
              activeTab === 'guide'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50 shadow-sm'
                : 'bg-transparent border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/40 dark:hover:bg-slate-850/40'
            }`}
          >
            <BookOpen size={16} className="text-emerald-600 dark:text-emerald-450" />
            <span>Khazanah Warisan</span>
          </button>

        </nav>

        {/* Tab display contents wrapper */}
        <section id="workspace-content-pane" className="transition-all duration-300">
          
          {activeTab === 'units' && (
            <div id="units-view-tab" className="space-y-6">
              <UnitConverter inputValueFromCalc={calculatorValueStr} />
            </div>
          )}

          {activeTab === 'currency' && (
            <div id="currency-view-tab" className="space-y-6">
              <CurrencyConverter inputValueFromCalc={calculatorValueStr} />
            </div>
          )}

          {activeTab === 'calc' && (
            <div id="calc-view-tab" className="space-y-6">
              <div className="bg-emerald-50/40 dark:bg-emerald-950/10 p-4 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl flex items-start gap-3">
                <HelpCircle size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block font-display">💡 Alatan Bersepadu: Hantar hasil kerja ke penukar!</span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    Gunakan kalkulator matematik bersekap di bawah untuk merekod, menolak, atau mendarab ukuran anda (cth: mendarab lebar bendang). Klik butang <strong className="font-semibold text-emerald-700 dark:text-emerald-400">"Tolak nilai ke Penukar"</strong> di dalam bar kalkulator untuk menghantar hasil jawapan tersebut secara automatik ke modul penukar tradisional.
                  </p>
                </div>
              </div>
              <Calculator onSendToConverter={handleReceiveValue} />
            </div>
          )}

          {activeTab === 'guide' && (
            <div id="guide-view-tab" className="space-y-6">
              <HeritageGuide />
            </div>
          )}

        </section>

      </main>

      {/* Solid Informational and Cultural Footer */}
      <footer id="app-footer" className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-850 py-8 px-4 transition-colors text-center mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-400 text-mono">
          
          <div className="space-y-1 text-center md:text-left">
            <div className="font-semibold text-slate-700 dark:text-slate-350 flex items-center justify-center md:justify-start gap-1.5">
              <Globe2 size={13} className="text-emerald-600 dark:text-emerald-400" />
              KIRA-KIRA Pro &mdash; Sistem Sukatan Warisan Malaysia
            </div>
            <p className="font-sans text-[11px] leading-relaxed">
              Diterjemah sepenuhnya ke bahasa kebangsaan. Mengintegrasi formula Kedah, Pulau Pinang, dan ukuran am.
            </p>
          </div>

          <div id="footer-badges-list" className="flex flex-wrap gap-2 justify-center">
            <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-450 rounded-md flex items-center gap-1">
              <Bookmark size={10} className="text-emerald-600" /> Relung Kedah Sedia
            </span>
            <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-450 rounded-md flex items-center gap-1">
              <TrendingUp size={10} className="text-emerald-600" /> Live Exchange rates
            </span>
          </div>

          <div className="text-[10px] text-slate-400">
            &copy; 2026. Warisan Sistem Sukatan Bendang dan Tradisi.
          </div>

        </div>
      </footer>

    </div>
  );
}
