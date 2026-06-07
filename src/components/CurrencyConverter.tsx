/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  DollarSign, 
  RefreshCcw, 
  ArrowLeftRight, 
  Info, 
  TrendingUp, 
  Activity,
  AlertCircle
} from 'lucide-react';
import { CurrencyData } from '../types';

export const SUPPORTED_CURRENCIES: CurrencyData[] = [
  { code: 'MYR', name: 'Ringgit Malaysia', symbol: 'RM', country: 'Malaysia' },
  { code: 'USD', name: 'Dolar Amerika Syarikat', symbol: '$', country: 'United States' },
  { code: 'SGD', name: 'Dolar Singapura', symbol: 'S$', country: 'Singapore' },
  { code: 'IDR', name: 'Rupiah Indonesia', symbol: 'Rp', country: 'Indonesia' },
  { code: 'THB', name: 'Baht Thailand', symbol: '฿', country: 'Thailand' },
  { code: 'EUR', name: 'Euro', symbol: '€', country: 'Eurozone' },
  { code: 'GBP', name: 'Pound Sterling', symbol: '£', country: 'United Kingdom' },
  { code: 'JPY', name: 'Yen Jepun', symbol: '¥', country: 'Japan' },
  { code: 'CNY', name: 'Yuan China', symbol: '¥', country: 'China' },
  { code: 'AUD', name: 'Dolar Australia', symbol: 'A$', country: 'Australia' },
  { code: 'SAR', name: 'Riyal Arab Saudi', symbol: 'SR', country: 'Saudi Arabia' },
  { code: 'INR', name: 'Rupee India', symbol: '₹', country: 'India' }
];

// Reliable default fallbacks (updated approx mid-2026 standards)
const FALLBACK_RATES_MYR_BASE: Record<string, number> = {
  MYR: 1.0,
  USD: 0.212,    // 1 USD = ~4.72 MYR
  SGD: 0.286,    // 1 SGD = ~3.50 MYR
  IDR: 3450.0,   // 1 MYR = ~3,450 Rupiah
  THB: 7.78,     // 1 MYR = ~7.78 Baht
  EUR: 0.196,    // 1 EUR = ~5.10 MYR
  GBP: 0.166,    // 1 GBP = ~6.02 MYR
  JPY: 33.15,    // 1 MYR = ~33.15 Yen
  CNY: 1.54,     // 1 MYR = ~1.54 Yuan
  AUD: 0.320,    // 1 AUD = ~3.12 MYR
  SAR: 0.800,    // 1 SAR = ~1.25 MYR
  INR: 17.65     // 1 MYR = ~17.65 Rupee
};

interface CurrencyConverterProps {
  inputValueFromCalc: number | null;
}

export default function CurrencyConverter({ inputValueFromCalc }: CurrencyConverterProps) {
  const [amount, setAmount] = useState<string>('100');
  const [fromCurr, setFromCurr] = useState<string>('MYR');
  const [toCurr, setToCurr] = useState<string>('USD');
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES_MYR_BASE);
  const [lastUpdated, setLastUpdated] = useState<string>('Mod Luar Talian (Anggaran)');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<{ text: string; error: boolean } | null>(null);

  const fetchRates = async () => {
    setIsLoading(true);
    setStatusMsg(null);
    try {
      // Fetch latest weights indexed base MYR
      const response = await fetch('https://open.er-api.com/v6/latest/MYR');
      if (!response.ok) {
        throw new Error('Respons rangkaian gagal.');
      }
      const data = await response.json();
      
      if (data && data.result === 'success' && data.rates) {
        setRates(data.rates);
        const dateObj = new Date(data.time_last_update_utc);
        setLastUpdated(`Kadar Langsung UTC: ${dateObj.toLocaleDateString()} ${dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
        setStatusMsg({ text: 'Kadar pertukaran mata wang langsung berjaya dikemaskini!', error: false });
      } else {
        throw new Error('Format data API ditolak.');
      }
    } catch (err) {
      console.warn('Currency API Fetch error, sticking to high-quality fallback rates.', err);
      setRates(FALLBACK_RATES_MYR_BASE);
      setLastUpdated('Mod Luar Talian (Kadar Siling Selesa)');
      setStatusMsg({ text: 'Gagal hubungi pelayan kadar langsung. Menggunakan kadar anggaran keselamatan.', error: true });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  // Handle value pushed from calculator
  useEffect(() => {
    if (inputValueFromCalc !== null && !isNaN(inputValueFromCalc)) {
      setAmount(inputValueFromCalc.toString());
    }
  }, [inputValueFromCalc]);

  const numAmount = parseFloat(amount) || 0;

  // Let's compute conversion
  // rates[X] represents how much of currency X is in 1 MYR.
  // E.g. USD = 0.212 (0.212 USD = 1 MYR), SGD = 0.286 (0.286 SGD = 1 MYR).
  // Thus to convert from A to B:
  // MYR equivalent of from_A = value_A / rates[A]
  // converted_B = MYR equivalent * rates[B] = (value_A / rates[A]) * rates[B]
  const convertCurrency = (val: number, from: string, to: string): number => {
    const rateFromBaseMYR = rates[from];
    const rateToBaseMYR = rates[to];

    if (!rateFromBaseMYR || !rateToBaseMYR) return 0;
    
    // First convert to base MYR
    const baseMYR = val / rateFromBaseMYR;
    // Conv to target
    return baseMYR * rateToBaseMYR;
  };

  const finalConvertedValue = convertCurrency(numAmount, fromCurr, toCurr);

  const handleSwapCurrencies = () => {
    const temp = fromCurr;
    setFromCurr(toCurr);
    setToCurr(temp);
  };

  const getCurrencySymbol = (code: string) => {
    return SUPPORTED_CURRENCIES.find(c => c.code === code)?.symbol || '';
  };

  const getCurrencyName = (code: string) => {
    return SUPPORTED_CURRENCIES.find(c => c.code === code)?.name || '';
  };

  return (
    <div id="currency-converter-workspace" className="space-y-6">
      
      {/* Real-time Status Card Alert */}
      <div id="currency-status-header" className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 dark:bg-slate-950 p-4 border border-slate-200 dark:border-slate-850 rounded-xl gap-4">
        <div className="space-y-1">
          <span className="font-display font-medium text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Status Kemas Kini</span>
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${rates === FALLBACK_RATES_MYR_BASE ? 'bg-emerald-400 animate-pulse' : 'bg-emerald-500'}`} />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {lastUpdated}
            </span>
          </div>
        </div>

        <button
          id="btn-refresh-rates"
          disabled={isLoading}
          onClick={fetchRates}
          className="flex items-center gap-2 text-xs font-semibold px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-650 dark:hover:bg-emerald-500 dark:text-white rounded-xl transition-all disabled:opacity-50 cursor-pointer shadow-sm active:scale-95"
        >
          <RefreshCcw size={13} className={isLoading ? 'animate-spin' : ''} />
          <span>{isLoading ? 'Mengambil Data...' : 'Kemas Kini Kadar'}</span>
        </button>
      </div>

      {statusMsg && (
        <div 
          id="curr-status-msg"
          className={`p-3 rounded-xl flex items-start gap-2 border text-xs leading-relaxed ${
            statusMsg.error 
              ? 'bg-red-500/5 border-red-500/10 text-red-650 dark:text-red-400' 
              : 'bg-emerald-500/5 border-emerald-500/10 text-emerald-700 dark:text-emerald-400'
          }`}
        >
          {statusMsg.error ? <AlertCircle size={14} className="shrink-0 mt-0.5" /> : <Activity size={14} className="shrink-0 mt-0.5" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Main Converter Form */}
      <div id="currency-converter-card" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Converter core card Form */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <h3 id="curr-box-title" className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
              <DollarSign size={18} className="text-emerald-600 dark:text-emerald-400" />
              Tukar Sipi Mata Wang Asing
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-4">
              
              {/* FROM Currency */}
              <div id="curr-from-card" className="md:col-span-5 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-xl p-4 space-y-2">
                <label id="lbl-curr-dari" className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Mata Wang Asal
                </label>

                <input
                  id="input-curr-val"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Masukkan amaun"
                  className="w-full bg-transparent font-display font-semibold text-2xl text-slate-800 dark:text-white border-b border-dashed border-slate-200 dark:border-slate-850 pb-1 focus:border-emerald-500 dark:focus:border-emerald-500 outline-none transition-colors"
                />

                <select
                  id="select-from-curr"
                  value={fromCurr}
                  onChange={(e) => setFromCurr(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none text-xs rounded-lg px-2.5 py-2 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
                >
                  {SUPPORTED_CURRENCIES.map(curr => (
                    <option key={curr.code} value={curr.code}>
                      {curr.code} - {curr.name} ({curr.symbol})
                    </option>
                  ))}
                </select>
              </div>

              {/* Interchange Button */}
              <div id="curr-swap-holder" className="md:col-span-1 flex justify-center">
                <button
                  id="btn-curr-swap"
                  onClick={handleSwapCurrencies}
                  aria-label="Tukar mata wang asal"
                  className="p-3 bg-slate-100 text-slate-500 hover:bg-emerald-600 hover:text-white rounded-full border border-slate-200/50 dark:bg-slate-800 dark:text-slate-350 dark:hover:bg-emerald-550 dark:hover:text-slate-950 dark:border-slate-700/60 transition-all cursor-pointer active:scale-90"
                >
                  <ArrowLeftRight size={16} className="rotate-90 md:rotate-0" />
                </button>
              </div>

              {/* TO Currency */}
              <div id="curr-to-card" className="md:col-span-5 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-xl p-4 space-y-2">
                <label id="lbl-curr-ke" className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Mata Wang Sasaran
                </label>

                <div id="curr-output-preview" className="font-display font-bold text-2xl text-emerald-600 dark:text-emerald-400 pb-1 border-b border-transparent truncate">
                  {getCurrencySymbol(toCurr)} {finalConvertedValue.toLocaleString('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                </div>

                <select
                  id="select-to-curr"
                  value={toCurr}
                  onChange={(e) => setToCurr(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none text-xs rounded-lg px-2.5 py-2 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
                >
                  {SUPPORTED_CURRENCIES.map(curr => (
                    <option key={curr.code} value={curr.code}>
                      {curr.code} - {curr.name} ({curr.symbol})
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* Quick Select Buttons */}
          <div id="curr-quick-select" className="mt-5 flex flex-wrap gap-2 items-center">
            <span className="text-[11px] text-slate-400 font-sans mr-1">Amaun Pantas ({getCurrencySymbol(fromCurr)}):</span>
            {[10, 50, 100, 250, 500, 1000].map(amt => (
              <button
                id={`btn-curr-quick-${amt}`}
                key={amt}
                onClick={() => setAmount(amt.toString())}
                className="text-xs px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-250 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-slate-905 rounded-md border border-slate-200/40 dark:border-slate-700/60 transition-colors cursor-pointer animate-fade-in"
              >
                {amt}
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic Formula & Visual explanation card */}
        <div id="curr-breakdown-card" className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 id="curr-calc-method" className="font-display font-semibold text-sm text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-1.5">
              <TrendingUp size={15} className="text-emerald-600 dark:text-emerald-400" />
              Formula Kadar Semasa
            </h3>

            <div className="p-4 bg-slate-50 dark:bg-slate-950/45 rounded-xl border border-slate-100 dark:border-slate-850 space-y-3 font-mono text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5 text-[10px]">Nilai Asas MYR</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold block">
                  {numAmount} {fromCurr} = {(numAmount / (rates[fromCurr] || 1)).toFixed(4)} RM
                </span>
              </div>
              
              <div className="pt-2 border-t border-dashed border-slate-200 dark:border-slate-800">
                <span className="text-slate-400 block mb-0.5 text-[10px]">Formula Pertukaran</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold block leading-tight">
                  ({numAmount} / {rates[fromCurr]}) × {rates[toCurr]}
                </span>
              </div>

              <div className="pt-2 border-t border-dashed border-slate-200 dark:border-slate-800">
                <span className="text-slate-400 block mb-0.5 text-[10px]">Kadar Penarafan Selari</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold block">
                  1 {fromCurr} = {convertCurrency(1, fromCurr, toCurr).toFixed(5)} {toCurr}
                </span>
                <span className="text-slate-400 block text-[9px] mt-0.5">
                  1 {toCurr} = {convertCurrency(1, toCurr, fromCurr).toFixed(5)} {fromCurr}
                </span>
              </div>
            </div>

            <div id="curr-warning-banner" className="flex items-start gap-2 text-[10px] text-slate-400 font-sans block leading-normal pt-2">
              <Info size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>Sila ambil perhatian bahawa aplikasi ini menggunakan kadar pertukaran komersial global. Transaksi sebenar pengurup wang fizikal mungkin mempunyai caj perkhidmatan tambahan.</span>
            </div>
          </div>
        </div>

      </div>

      {/* RM1 Exchange Rates Table Grid */}
      <div id="curr-myr1-grid" className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-6">
        <h3 id="curr-table-header" className="font-display font-extrabold text-base text-slate-800 dark:text-white tracking-tight flex items-center gap-2 mb-4">
          <Activity size={16} className="text-emerald-500" />
          Kadar Penilaian RM 1.00 (Kadar Berbanding Ringgit Malaysia)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {SUPPORTED_CURRENCIES.filter(c => c.code !== 'MYR').map(curr => {
            const myrToTargetRate = rates[curr.code] || 0;
            const targetToMYRRate = myrToTargetRate > 0 ? (1 / myrToTargetRate) : 0;
            return (
              <div 
                id={`curr-grid-item-${curr.code}`}
                key={curr.code} 
                className="bg-white dark:bg-slate-900 border border-slate-200/60 p-3.5 rounded-xl space-y-1 block"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-display">{curr.code}</span>
                  <span className="text-[10px] text-slate-400 font-sans truncate">{curr.country}</span>
                </div>
                <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  RM 1.00 = {myrToTargetRate.toFixed(4)} {curr.symbol}
                </div>
                <div className="text-[9px] text-slate-400 font-mono">
                  1 {curr.code} = RM {targetToMYRRate.toFixed(3)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
