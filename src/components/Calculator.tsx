/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Delete, Trash2, ArrowRightLeft, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CalculationHistoryItem } from '../types';

interface CalculatorProps {
  onSendToConverter?: (value: number) => void;
}

export default function Calculator({ onSendToConverter }: CalculatorProps) {
  const [expression, setExpression] = useState('');
  const [displayValue, setDisplayValue] = useState('0');
  const [history, setHistory] = useState<CalculationHistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const { key } = e;
      if (key >= '0' && key <= '9') {
        handleDigit(key);
      } else if (key === '.' || key === ',') {
        handleDigit('.');
      } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        let op = key;
        if (key === '*') op = '×';
        if (key === '/') op = '÷';
        handleOperator(op);
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculateResult();
      } else if (key === 'Backspace') {
        handleBackspace();
      } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expression, justCalculated]);

  const handleDigit = (digit: string) => {
    if (justCalculated) {
      setDisplayValue(digit);
      setExpression(digit);
      setJustCalculated(false);
      return;
    }

    if (displayValue === '0' && digit !== '.') {
      setDisplayValue(digit);
      setExpression(digit);
    } else {
      if (digit === '.' && displayValue.includes('.')) return;
      setDisplayValue(prev => prev + digit);
      setExpression(prev => prev + digit);
    }
  };

  const handleOperator = (op: string) => {
    setJustCalculated(false);
    // Avoid double operators
    const lastChar = expression.trim().slice(-1);
    if (['+', '-', '×', '÷', '%'].includes(lastChar)) {
      setExpression(prev => prev.trim().slice(0, -1) + ' ' + op + ' ');
      return;
    }

    setExpression(prev => prev + ' ' + op + ' ');
    setDisplayValue('0');
  };

  const handleBackspace = () => {
    if (expression.length === 0) return;
    
    const trimmed = expression.trim();
    const lastSpaceIdx = trimmed.lastIndexOf(' ');
    
    if (lastSpaceIdx !== -1 && trimmed.length - lastSpaceIdx <= 2) {
      // Removing an operator
      setExpression(expression.slice(0, lastSpaceIdx));
      setDisplayValue('0');
    } else {
      // Removing a digit
      const newValue = expression.slice(0, -1);
      setExpression(newValue);
      
      const parts = newValue.trim().split(' ');
      const lastPart = parts[parts.length - 1];
      setDisplayValue(lastPart || '0');
    }
  };

  const clearAll = () => {
    setExpression('');
    setDisplayValue('0');
    setJustCalculated(false);
  };

  const calculateResult = () => {
    if (!expression.trim()) return;

    try {
      // Sanitise operation for eval
      let evalExpr = expression
        .replace(/×/g, '*')
        .replace(/÷/g, '/');

      // Simple security strip & evaluate
      // Matches basic digits, math operators, decimals & whitespace
      if (!/^[0-9+\-*/().%\s]+$/.test(evalExpr)) {
        throw new Error('Ekspresi Tidak Sah');
      }

      // Handle percentage
      // We can split and replace e.g. "X %" as "* 0.01" or parse simply
      // But commonly e.g. "200 * 5 %" or "5 % " is handled. Let's do simple eval of percent
      evalExpr = evalExpr.replace(/([0-9.]+)\s*%/g, '($1/100)');

      const mathResult = Function(`"use strict"; return (${evalExpr})`)();
      
      if (mathResult === undefined || isNaN(mathResult) || !isFinite(mathResult)) {
        setDisplayValue('Ralat');
        return;
      }

      // Format result cleanly
      const formattedResult = Number(mathResult.toFixed(8)).toString();

      // Add to history
      const newHistoryItem: CalculationHistoryItem = {
        id: Math.random().toString(),
        expression: expression,
        result: formattedResult,
        timestamp: new Date()
      };

      setHistory(prev => [newHistoryItem, ...prev].slice(0, 20)); // Limit to 20
      setDisplayValue(formattedResult);
      setExpression(formattedResult);
      setJustCalculated(true);
    } catch (err) {
      setDisplayValue('Ralat');
    }
  };

  const selectHistoryItem = (item: CalculationHistoryItem) => {
    setExpression(item.result);
    setDisplayValue(item.result);
    setJustCalculated(true);
    setShowHistory(false);
  };

  const handleSendVal = () => {
    const num = parseFloat(displayValue);
    if (!isNaN(num) && onSendToConverter) {
      onSendToConverter(num);
    }
  };

  return (
    <div id="calculator-section" className="w-full flex flex-col md:flex-row gap-6">
      {/* Main Panel */}
      <div id="calculator-card" className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        {/* Screen Area */}
        <div id="calculator-screen" className="bg-slate-50 dark:bg-slate-950/50 p-6 flex flex-col justify-end items-end min-h-[140px] border-b border-slate-100 dark:border-slate-900 text-right">
          <div id="expression-view" className="text-sm font-mono text-slate-400 dark:text-slate-500 overflow-x-auto whitespace-nowrap w-full scrollbar-none h-6 block">
            {expression || ' '}
          </div>
          <div id="display-value" className="text-4xl font-display font-medium text-slate-800 dark:text-white tracking-tight break-all max-h-[80px] overflow-y-auto w-full">
            {displayValue}
          </div>
        </div>

        {/* Integration Bar */}
        <div id="calc-integrations" className="bg-slate-100/50 dark:bg-slate-900/60 p-3 flex justify-between items-center px-4 border-b border-slate-100 dark:border-slate-850">
          <button 
            id="btn-toggle-history"
            onClick={() => setShowHistory(prev => !prev)}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 cursor-pointer transition-colors"
          >
            <History size={14} />
            <span>Sejarah {history.length > 0 ? `(${history.length})` : ''}</span>
          </button>
          
          <button
            id="btn-push-to-converter"
            disabled={displayValue === 'Ralat' || displayValue === '0'}
            onClick={handleSendVal}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
              displayValue === 'Ralat' || displayValue === '0'
                ? 'opacity-40 cursor-not-allowed border-slate-200 dark:border-slate-800 text-slate-400'
                : 'bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/45 dark:border-emerald-900/40 dark:text-emerald-400 cursor-pointer active:scale-95'
            }`}
          >
            <ArrowRightLeft size={12} />
            <span>Tolak nilai ke Penukar ({parseFloat(displayValue) || 0})</span>
          </button>
        </div>

        {/* Keyboard Layout */}
        <div id="calculator-keypad" className="p-4 grid grid-cols-4 gap-2 text-lg">
          {/* Row 1 */}
          <button
            id="btn-calc-clear"
            onClick={clearAll}
            className="col-span-2 py-3.5 rounded-xl text-center font-display font-semibold transition-all duration-100 bg-red-50 text-red-650 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 cursor-pointer active:scale-95"
          >
            AC
          </button>
          <button
            id="btn-calc-percent"
            onClick={() => handleOperator('%')}
            className="py-3.5 rounded-xl text-center font-mono font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer active:scale-95"
          >
            %
          </button>
          <button
            id="btn-calc-div"
            onClick={() => handleOperator('÷')}
            className="py-3.5 rounded-xl text-center font-mono font-bold border border-emerald-100/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900/10 dark:bg-emerald-950/40 dark:text-emerald-400 dark:hover:bg-emerald-900/30 cursor-pointer active:scale-95 animate-fade-in"
          >
            ÷
          </button>

          {/* Row 2 */}
          <button
            id="btn-calc-7"
            onClick={() => handleDigit('7')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            7
          </button>
          <button
            id="btn-calc-8"
            onClick={() => handleDigit('8')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            8
          </button>
          <button
            id="btn-calc-9"
            onClick={() => handleDigit('9')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            9
          </button>
          <button
            id="btn-calc-mult"
            onClick={() => handleOperator('×')}
            className="py-3.5 rounded-xl text-center font-mono font-bold border border-emerald-100/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900/10 dark:bg-emerald-950/40 dark:text-emerald-400 dark:hover:bg-emerald-900/30 cursor-pointer active:scale-95 animate-fade-in"
          >
            ×
          </button>

          {/* Row 3 */}
          <button
            id="btn-calc-4"
            onClick={() => handleDigit('4')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            4
          </button>
          <button
            id="btn-calc-5"
            onClick={() => handleDigit('5')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            5
          </button>
          <button
            id="btn-calc-6"
            onClick={() => handleDigit('6')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            6
          </button>
          <button
            id="btn-calc-sub"
            onClick={() => handleOperator('-')}
            className="py-3.5 rounded-xl text-center font-mono font-bold border border-emerald-100/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900/10 dark:bg-emerald-950/40 dark:text-emerald-400 dark:hover:bg-emerald-900/30 cursor-pointer active:scale-95 animate-fade-in"
          >
            -
          </button>

          {/* Row 4 */}
          <button
            id="btn-calc-1"
            onClick={() => handleDigit('1')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            1
          </button>
          <button
            id="btn-calc-2"
            onClick={() => handleDigit('2')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            2
          </button>
          <button
            id="btn-calc-3"
            onClick={() => handleDigit('3')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            3
          </button>
          <button
            id="btn-calc-add"
            onClick={() => handleOperator('+')}
            className="py-3.5 rounded-xl text-center font-mono font-bold border border-emerald-100/30 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900/10 dark:bg-emerald-950/40 dark:text-emerald-400 dark:hover:bg-emerald-900/30 cursor-pointer active:scale-95 animate-fade-in"
          >
            +
          </button>

          {/* Row 5 */}
          <button
            id="btn-calc-0"
            onClick={() => handleDigit('0')}
            className="py-3.5 rounded-xl text-center font-mono font-medium text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            0
          </button>
          <button
            id="btn-calc-dot"
            onClick={() => handleDigit('.')}
            className="py-3.5 rounded-xl text-center font-mono font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 cursor-pointer active:scale-95"
          >
            .
          </button>
          <button
            id="btn-calc-back"
            onClick={handleBackspace}
            aria-label="Padam"
            className="py-3.5 rounded-xl flex items-center justify-center bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer active:scale-95"
          >
            <Delete size={20} />
          </button>
          <button
            id="btn-calc-equals"
            onClick={calculateResult}
            className="py-3.5 rounded-xl text-center font-mono font-bold bg-emerald-600 border border-emerald-700 text-white hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 cursor-pointer active:scale-95 shadow-md"
          >
            =
          </button>
        </div>
      </div>

      {/* History Drawer / Side Panel */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            id="calculator-history"
            initial={{ opacity: 0, width: 0, scaleX: 0.9 }}
            animate={{ opacity: 1, width: '280px', scaleX: 1 }}
            exit={{ opacity: 0, width: 0, scaleX: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="md:block hidden bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 overflow-hidden flex flex-col max-h-[465px]"
          >
            <div id="history-header" className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-850">
              <span className="font-display font-bold text-sm tracking-tight text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <History size={16} className="text-emerald-600 dark:text-emerald-400" />
                Sejarah Kiraan
              </span>
              {history.length > 0 && (
                <button
                  id="btn-clear-history"
                  onClick={() => setHistory([])}
                  aria-label="Padam semua sejarah"
                  className="p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>

            <div id="history-list" className="flex-1 overflow-y-auto mt-3 space-y-3.5 scrollbar-thin">
              {history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <span className="text-xs text-slate-400 font-sans">Tiada sejarah penulisan lagi. Keputusan kiraan akan disimpan di sini.</span>
                </div>
              ) : (
                history.map((item) => (
                  <button
                    id={`history-item-${item.id}`}
                    key={item.id}
                    onClick={() => selectHistoryItem(item)}
                    className="w-full text-right p-2.5 rounded-xl border border-dashed border-slate-200 hover:border-emerald-500 bg-white hover:bg-emerald-50/10 dark:border-slate-800 dark:hover:border-emerald-500/45 dark:bg-slate-900/40 dark:hover:bg-emerald-500/5 transition-all text-left flex flex-col cursor-pointer"
                  >
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-mono block truncate w-full mb-0.5">
                      {item.expression}
                    </span>
                    <span className="text-sm font-semibold font-mono text-slate-700 dark:text-slate-200 block truncate w-full">
                      {item.result}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History panel for Mobile devices */}
      {showHistory && (
        <div id="calculator-history-mobile" className="md:hidden block bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col space-y-2 mt-2 w-full">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-850">
            <span className="font-display font-semibold text-xs text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <History size={14} className="text-emerald-600 dark:text-emerald-400" />
              Sejarah (Telefon Bimbit)
            </span>
            {history.length > 0 && (
              <button
                id="btn-clear-history-m"
                onClick={() => setHistory([])}
                className="text-[10px] text-red-500 hover:underline cursor-pointer flex items-center gap-0.5"
              >
                <Trash2 size={10} /> Padam Semua
              </button>
            )}
          </div>
          <div className="max-h-[140px] overflow-y-auto space-y-2">
            {history.length === 0 ? (
              <span className="text-[11px] text-slate-400 block py-2">Tiada sejarah lagi.</span>
            ) : (
              history.slice(0, 5).map((item) => (
                <div
                  id={`history-item-mob-${item.id}`}
                  key={item.id}
                  onClick={() => selectHistoryItem(item)}
                  className="flex justify-between items-center bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-100 dark:border-slate-850 cursor-pointer active:bg-slate-100"
                >
                  <span className="text-[11px] font-mono text-slate-400 truncate max-w-[50%]">{item.expression}</span>
                  <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">= {item.result}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
