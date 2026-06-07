/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Maximize2, 
  Ruler, 
  Weight, 
  Droplet, 
  ArrowLeftRight, 
  BookOpen, 
  Info,
  Layers,
  Sparkles
} from 'lucide-react';
import { TRADITIONAL_UNIT_DATA, convertTraditional, formatUnitValue } from '../utils/conversions';
import { UnitCategory, TraditionalUnit } from '../types';

interface UnitConverterProps {
  inputValueFromCalc: number | null;
}

export default function UnitConverter({ inputValueFromCalc }: UnitConverterProps) {
  const [category, setCategory] = useState<UnitCategory>('luas');
  const [val, setVal] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>('');
  const [toUnit, setToUnit] = useState<string>('');

  // Initialise defaults when category changes
  useEffect(() => {
    const data = TRADITIONAL_UNIT_DATA[category];
    if (data && data.units.length >= 2) {
      // Find a traditional unit for "From" and a metric/imperial one for "To"
      const traditional = data.units.find(u => u.id.includes('kedah') || u.id.includes('standard') || u.id === 'gantang' || u.id === 'depa' || u.id === 'kati');
      const standard = data.units.find(u => u.id === 'meter_persegi' || u.id === 'kaki_persegi' || u.id === 'meter' || u.id === 'kilogram' || u.id === 'liter');
      
      setFromUnit(traditional ? traditional.id : data.units[0].id);
      setToUnit(standard ? standard.id : data.units[1].id);
    }
  }, [category]);

  // Handle value pushed from calculator
  useEffect(() => {
    if (inputValueFromCalc !== null && !isNaN(inputValueFromCalc)) {
      setVal(inputValueFromCalc.toString());
    }
  }, [inputValueFromCalc]);

  const categoryInfo = TRADITIONAL_UNIT_DATA[category];
  const numValue = parseFloat(val) || 0;
  
  const fromUnitObj = categoryInfo?.units.find(u => u.id === fromUnit);
  const toUnitObj = categoryInfo?.units.find(u => u.id === toUnit);

  const convertedValue = convertTraditional(numValue, fromUnit, toUnit, category);

  const handleSwapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  // Helper to choose corresponding Lucide category icon
  const renderCategoryIcon = (cat: UnitCategory, size = 18) => {
    switch (cat) {
      case 'luas': return <Maximize2 size={size} />;
      case 'panjang': return <Ruler size={size} />;
      case 'berat': return <Weight size={size} />;
      case 'isipadu': return <Droplet size={size} />;
    }
  };

  // Step-by-step breakdown text
  const getBreakdown = () => {
    if (!fromUnitObj || !toUnitObj) return null;
    const baseName = categoryInfo.baseUnitSILabel;
    
    // If standard matches exactly, simplify
    if (fromUnitObj.id === toUnitObj.id) {
      return `Nilai yang sama kerana unit asal dan sasaran adalah serupa.`;
    }

    return (
      <div className="space-y-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
        <div>
          1. Tukar <span className="text-slate-700 dark:text-slate-300 font-semibold">{fromUnitObj.name}</span> ke unit asas sistem rasmi ({categoryInfo.baseUnitSI}):
        </div>
        <div className="pl-4 border-l-2 border-slate-200 dark:border-slate-800">
          {numValue} × {fromUnitObj.factorToStandard} = <span className="text-slate-800 dark:text-slate-200 font-semibold">{(numValue * fromUnitObj.factorToStandard).toFixed(6).replace(/\.?0+$/, '')} {categoryInfo.baseUnitSI}</span>
        </div>
        <div className="pt-1.5">
          2. Bahagikan nilai asas tersebut dengan kadar <span className="text-slate-700 dark:text-slate-300 font-semibold">{toUnitObj.name}</span>:
        </div>
        <div className="pl-4 border-l-2 border-slate-200 dark:border-slate-800">
          {(numValue * fromUnitObj.factorToStandard).toFixed(6).replace(/\.?0+$/, '')} / {toUnitObj.factorToStandard} = <span className="text-emerald-600 dark:text-emerald-400 font-bold">{formatUnitValue(convertedValue)} {toUnitObj.subText || ''}</span>
        </div>
      </div>
    );
  };

  return (
    <div id="unit-converter-workspace" className="w-full space-y-6">
      
      {/* Category Tabs */}
      <div id="category-tabs" className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {(Object.keys(TRADITIONAL_UNIT_DATA) as UnitCategory[]).map((cat) => {
          const catData = TRADITIONAL_UNIT_DATA[cat];
          const isActive = category === cat;
          return (
            <button
              id={`tab-category-${cat}`}
              key={cat}
              onClick={() => setCategory(cat)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border font-display text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 border-emerald-600 text-white dark:bg-emerald-600 dark:border-emerald-600 dark:text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className={isActive ? 'text-emerald-250 dark:text-emerald-100' : 'text-slate-400 dark:text-slate-500'}>
                {renderCategoryIcon(cat, 18)}
              </span>
              <span className="truncate">{catData.title}</span>
            </button>
          );
        })}
      </div>

      <div id="converter-box" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Converter Interlocking Input Form */}
        <div id="converter-core" className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-5">
            <h3 id="converter-h3" className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
              <Layers size={18} className="text-emerald-600 dark:text-emerald-405" />
              Sistem Penukaran Dua Hala
            </h3>

            {/* Input fields */}
            <div className="grid grid-cols-1 md:grid-cols-11 items-center gap-3">
              
              {/* FROM Card */}
              <div id="from-unit-card" className="md:col-span-5 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-xl p-4 space-y-2">
                <label id="lbl-unit-asal" className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Unit Asal (Dari)
                </label>
                
                <input
                  id="input-conv-val"
                  type="number"
                  value={val}
                  onChange={(e) => setVal(e.target.value)}
                  placeholder="Masukkan nilai"
                  className="w-full bg-transparent font-display font-semibold text-xl text-slate-800 dark:text-white border-b border-dashed border-slate-200 dark:border-slate-850 pb-1 focus:border-emerald-500 dark:focus:border-emerald-500 outline-none transition-colors"
                />

                <select
                  id="select-from-unit"
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none text-xs rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
                >
                  {categoryInfo?.units.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} {u.subText ? `(${u.subText})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Interchanger / Swap Button */}
              <div id="interchange-holder" className="md:col-span-1 flex justify-center">
                <button
                  id="btn-unit-swap"
                  onClick={handleSwapUnits}
                  aria-label="Tukar unit asal dan sasaran"
                  className="p-3 bg-slate-100 text-slate-500 hover:bg-emerald-600 hover:text-white rounded-full border border-slate-200/50 dark:bg-slate-800 dark:text-slate-350 dark:hover:bg-emerald-500 dark:hover:text-slate-950 dark:border-slate-700/60 transition-all cursor-pointer active:scale-90"
                >
                  <ArrowLeftRight size={16} className="rotate-90 md:rotate-0" />
                </button>
              </div>

              {/* TO Card */}
              <div id="to-unit-card" className="md:col-span-5 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-xl p-4 space-y-2">
                <label id="lbl-unit-sasaran" className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  Unit Sasaran (Ke)
                </label>
                
                <div id="output-conv-preview" className="font-display font-bold text-xl text-emerald-600 dark:text-emerald-400 pb-1 border-b border-transparent truncate">
                  {formatUnitValue(convertedValue)}
                </div>

                <select
                  id="select-to-unit"
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border-none text-xs rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-emerald-500 outline-none text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
                >
                  {categoryInfo?.units.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} {u.subText ? `(${u.subText})` : ''}
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* Mathematical Step-by-Step Breakdown */}
          {fromUnitObj && toUnitObj && (
            <div id="mathematical-breakdown" className="mt-6 pt-5 border-t border-slate-150 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/10 p-4 rounded-xl">
              <div className="flex items-center gap-1.5 mb-3">
                <Info size={14} className="text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-display font-bold text-slate-700 dark:text-slate-350 tracking-tight">Kiraan Cara Tradisional</span>
              </div>
              {getBreakdown()}
            </div>
          )}

        </div>

        {/* Dynamic Unit Encyclopedia Info Box */}
        <div id="unit-descriptions-card" className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <h3 id="encyclopedia-title" className="font-display font-bold text-base text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
              <BookOpen size={16} className="text-emerald-600 dark:text-emerald-400" />
              Ensiklopedia Ukuran Melayu
            </h3>

            {fromUnitObj && (
              <div id="from-unit-desc" className="p-3 bg-emerald-550/5 border border-emerald-300/10 rounded-xl space-y-1">
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  🔍 {fromUnitObj.name}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {fromUnitObj.description}
                </p>
                {fromUnitObj.origins && (
                  <p className="text-[10px] text-slate-400 dark:text-slate-450 italic leading-snug">
                    <strong className="font-medium font-sans">Sejarah/Asal:</strong> {fromUnitObj.origins}
                  </p>
                )}
              </div>
            )}

            {toUnitObj && fromUnit !== toUnit && (
              <div id="to-unit-desc" className="p-3 bg-slate-50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-800 rounded-xl space-y-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  💡 {toUnitObj.name}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                  {toUnitObj.description}
                </p>
                {toUnitObj.origins && (
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 italic leading-snug">
                    <strong className="font-medium font-sans">Sejarah/Asal:</strong> {toUnitObj.origins}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-850 flex items-center gap-2 text-[10px] text-slate-400 block font-mono">
                  <Sparkles size={12} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Unit asas sukatan tradisi biasanya disandarkan pada biologi (tubuh manusia) dan alam sebelum diseragamkan dengan Sistem Imperial.</span>
                </div>
        </div>

      </div>

      {/* Grid of ALL conversions (Bandingan Nilai Pantas) */}
      <div id="all-conversions-grid" className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h3 id="swift-conversions-header" className="font-display font-extrabold text-base text-slate-800 dark:text-white tracking-tight flex items-center gap-2 mb-4">
          <Maximize2 size={16} className="text-emerald-600 dark:text-emerald-400" />
          Bandingan Serta-merta (Equivalent Values) untuk {numValue} {fromUnitObj?.name || ''}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoryInfo?.units.map((unit) => {
            const resultForUnit = convertTraditional(numValue, fromUnit, unit.id, category);
            const isSelf = unit.id === fromUnit;
            return (
              <div
                id={`compare-card-${unit.id}`}
                key={unit.id}
                className={`p-4 rounded-xl border transition-all ${
                  isSelf
                    ? 'bg-emerald-50/40 border-emerald-300 dark:bg-emerald-500/5 dark:border-emerald-500/20 shadow-xs'
                    : 'bg-white border-slate-200/70 hover:border-slate-300 dark:bg-slate-900 dark:border-slate-850 dark:hover:border-slate-800'
                }`}
              >
                <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
                  {unit.subText || unit.id.split('_').join(' ')}
                </div>
                <div className="text-lg font-mono font-bold text-slate-800 dark:text-slate-100 mt-1 truncate">
                  {formatUnitValue(resultForUnit)}
                </div>
                <div className="text-xs text-slate-605 dark:text-slate-350 font-semibold flex items-center gap-1.5 mt-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isSelf ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`} />
                  {unit.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
