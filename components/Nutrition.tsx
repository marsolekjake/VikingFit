import React from 'react';
import { MOCK_STATS } from '../constants';
import { Plus, ScanBarcode, Zap } from 'lucide-react';

export const Nutrition: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-zinc-100">Nutrition</h2>
          <p className="text-zinc-400">Track your fuel and macros.</p>
        </div>
        <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg font-bold transition-colors">
            <Plus size={18} /> Log Meal
        </button>
      </header>

      {/* Main Macro Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center text-center">
              <h3 className="text-rose-400 font-bold tracking-wider text-sm mb-2">PROTEIN</h3>
              <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                      <circle cx="64" cy="64" r="56" stroke="#27272a" strokeWidth="12" fill="none" />
                      <circle cx="64" cy="64" r="56" stroke="#fb7185" strokeWidth="12" fill="none" strokeDasharray="351" strokeDashoffset={351 - (351 * (MOCK_STATS.proteinConsumed / MOCK_STATS.proteinTarget))} strokeLinecap="round" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                      <span className="text-2xl font-black text-white">{MOCK_STATS.proteinConsumed}g</span>
                      <span className="text-xs text-zinc-500">of {MOCK_STATS.proteinTarget}g</span>
                  </div>
              </div>
          </div>

          <div className="md:col-span-2 bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-zinc-200 font-bold">Today's Intake</h3>
                <button className="text-purple-500 text-sm font-semibold hover:text-purple-400 flex items-center gap-1">
                    <ScanBarcode size={16} /> Scan Label
                </button>
              </div>

              <div className="space-y-4">
                  {['Breakfast - 2 Eggs, Oatmeal', 'Lunch - Chicken Breast, Rice', 'Snack - Whey Protein'].map((meal, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-zinc-950/50 rounded-lg border border-zinc-800/50">
                          <span className="text-zinc-300">{meal}</span>
                          <span className="font-mono text-zinc-500 text-sm">{(400 + idx * 50)} kcal</span>
                      </div>
                  ))}
              </div>

               {/* AI Feature */}
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-900/40 to-indigo-900/40 rounded-xl border border-purple-500/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-purple-500/20 p-2 rounded text-purple-400"><Zap size={20}/></div>
                    <div>
                        <p className="text-purple-200 font-bold text-sm">Smart Macro Balancer</p>
                        <p className="text-purple-300/70 text-xs">You are short 60g protein. Suggested: Greek Yogurt + Casein.</p>
                    </div>
                </div>
                <button className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded">Adjust Plan</button>
              </div>
          </div>
      </div>
    </div>
  );
};