import React, { useEffect, useState } from 'react';
import { DailyStats, ChartDataPoint } from '../types';
import { MOCK_STATS, WEEKLY_ACTIVITY_DATA } from '../constants';
import { getSmartInsight } from '../services/geminiService';
import { Activity, Flame, Moon, Footprints, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string>("Analyzing data...");
  const [stats] = useState<DailyStats>(MOCK_STATS);

  useEffect(() => {
    // Determine context for the AI
    const context = `Score: ${stats.readinessScore}, Calories: ${stats.caloriesConsumed}/${stats.caloriesTarget}, Sleep: ${stats.sleepHours}h, HRV: ${stats.hrv}`;
    
    // Simulate AI loading or fetch real AI
    getSmartInsight(context).then(setInsight);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-zinc-100">Dashboard</h2>
          <p className="text-zinc-400">Welcome back. Let's hit your targets today.</p>
        </div>
        <div className="bg-zinc-900/50 backdrop-blur p-4 rounded-xl border border-purple-500/30 max-w-lg">
          <div className="flex items-start space-x-3">
            <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400 shrink-0">
               <BotIcon />
            </div>
            <div>
                 <p className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-1">Coach Insight</p>
                 <p className="text-sm text-zinc-300 italic">"{insight}"</p>
            </div>
          </div>
        </div>
      </header>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {/* Readiness Score - Large Card */}
        <div className="md:col-span-2 lg:col-span-2 bg-zinc-900 rounded-2xl p-6 border border-zinc-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-purple-600/20 transition-all duration-700"></div>
            
            <div className="flex justify-between items-start relative z-10">
                <div>
                    <h3 className="text-lg font-medium text-zinc-400">Readiness Score</h3>
                    <div className="mt-4 flex items-baseline space-x-2">
                        <span className="text-6xl font-black text-white tracking-tighter">{stats.readinessScore}</span>
                        <span className="text-purple-500 font-bold text-xl">/ 100</span>
                    </div>
                    <p className="mt-2 text-sm text-zinc-400">Your physical state is <span className="text-green-400 font-bold">Optimal</span>.</p>
                </div>
                <div className="h-24 w-24 rounded-full border-8 border-zinc-800 flex items-center justify-center relative">
                    <div className="absolute inset-0 rounded-full border-8 border-purple-600 border-t-transparent transform -rotate-45"></div>
                    <Activity size={32} className="text-purple-500" />
                </div>
            </div>

             {/* Activity Chart Mini */}
            <div className="mt-8 h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={WEEKLY_ACTIVITY_DATA}>
                    <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="#27272a" strokeDasharray="3 3" />
                    <Tooltip contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', color: '#f4f4f5' }} />
                    <Area type="monotone" dataKey="value" stroke="#9333ea" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Macros */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between">
            <div className="flex items-center justify-between">
                <div className="p-2 bg-rose-500/20 rounded-lg text-rose-500"><Flame size={20} /></div>
                <span className="text-xs text-zinc-500 font-mono">CALORIES</span>
            </div>
            <div>
                <span className="text-3xl font-bold text-white">{stats.caloriesConsumed}</span>
                <span className="text-sm text-zinc-500"> / {stats.caloriesTarget}</span>
            </div>
            <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: `${(stats.caloriesConsumed / stats.caloriesTarget) * 100}%` }}></div>
            </div>
             <div className="mt-4 pt-4 border-t border-zinc-800">
                 <p className="text-xs text-zinc-400 flex items-center gap-1">
                    <ArrowUpRight size={12} className="text-green-500"/> 
                    <span className="text-green-500">12%</span> vs yesterday
                 </p>
            </div>
        </div>

        {/* Recovery */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 flex flex-col justify-between">
            <div className="flex items-center justify-between">
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><Moon size={20} /></div>
                <span className="text-xs text-zinc-500 font-mono">RECOVERY</span>
            </div>
            <div>
                <span className="text-3xl font-bold text-white">{stats.hrv}</span>
                <span className="text-sm text-zinc-500"> ms HRV</span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
                 <div className="bg-zinc-800/50 p-2 rounded">
                    <p className="text-xs text-zinc-400">Sleep</p>
                    <p className="text-lg font-semibold text-cyan-100">{stats.sleepHours}h</p>
                 </div>
                 <div className="bg-zinc-800/50 p-2 rounded">
                    <p className="text-xs text-zinc-400">RHR</p>
                    <p className="text-lg font-semibold text-cyan-100">48</p>
                 </div>
            </div>
        </div>

        {/* Steps */}
        <div className="md:col-span-1 lg:col-span-1 bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
             <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-500"><Footprints size={20} /></div>
                <h3 className="font-semibold text-zinc-200">Daily Steps</h3>
             </div>
             <div className="flex items-end space-x-2">
                <span className="text-4xl font-bold text-white">{stats.steps.toLocaleString()}</span>
                <span className="text-sm text-zinc-400 mb-1">steps</span>
             </div>
             <p className="text-xs text-emerald-400 mt-2">Goal: 10,000 (84%)</p>
        </div>

         {/* Workout of the day */}
         <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-purple-900 to-indigo-900 rounded-2xl p-6 border border-purple-900 text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
            <div className="relative z-10">
                <h3 className="text-2xl font-black italic uppercase">Today's Session: Upper Body Power</h3>
                <p className="text-purple-100 opacity-90 mt-1 max-w-md">Compound push movements focusing on strength and stability. Warm up thoroughly.</p>
                <div className="flex gap-4 mt-4">
                    <span className="px-3 py-1 bg-black/30 rounded text-sm font-semibold">60 Min</span>
                    <span className="px-3 py-1 bg-black/30 rounded text-sm font-semibold">High Intensity</span>
                </div>
            </div>
            <button className="mt-6 md:mt-0 relative z-10 bg-white text-purple-900 hover:bg-purple-50 font-bold py-3 px-8 rounded-lg shadow-lg transition-transform hover:scale-105 active:scale-95">
                Start Session
            </button>
            {/* Texture overlay */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
         </div>

      </div>
    </div>
  );
};

const BotIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
);