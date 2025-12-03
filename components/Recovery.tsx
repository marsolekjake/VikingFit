import React from 'react';
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { MOCK_STATS, WEEKLY_ACTIVITY_DATA } from '../constants';
import { Battery, Moon, Brain, AlertCircle } from 'lucide-react';

export const Recovery: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
        <header>
          <h2 className="text-3xl font-bold text-zinc-100">Recovery</h2>
          <p className="text-zinc-400">Monitor your rest and readiness stats.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Main Status */}
            <div className="lg:col-span-2 bg-gradient-to-br from-cyan-900/50 to-zinc-900 rounded-2xl p-6 border border-cyan-900/50 relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <Battery className="text-cyan-400" />
                        <span className="text-cyan-200 font-bold uppercase tracking-widest text-xs">Body Battery</span>
                    </div>
                    <h3 className="text-5xl font-black text-white">{MOCK_STATS.hrv} <span className="text-lg font-normal text-cyan-200">HRV</span></h3>
                    <p className="mt-4 text-cyan-100 max-w-xs">Your nervous system is primed. Great day for a high-intensity session.</p>
                </div>
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 opacity-20">
                    <Moon size={200} />
                </div>
            </div>

            {/* Sleep Metrics */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
                <h4 className="text-zinc-400 text-sm font-bold uppercase mb-4">Sleep Quality</h4>
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{MOCK_STATS.sleepHours}</span>
                    <span className="text-zinc-500">hours</span>
                </div>
                <div className="mt-6 space-y-2">
                    <div className="flex justify-between text-xs text-zinc-400">
                        <span>Deep Sleep</span>
                        <span>1h 45m</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full">
                        <div className="bg-cyan-500 h-full rounded-full w-[25%]"></div>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-400 mt-2">
                        <span>REM</span>
                        <span>2h 10m</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1.5 rounded-full">
                        <div className="bg-purple-500 h-full rounded-full w-[30%]"></div>
                    </div>
                </div>
            </div>

            {/* Cognitive/Mental */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
                <h4 className="text-zinc-400 text-sm font-bold uppercase mb-4">Mental Load</h4>
                 <div className="flex items-center justify-center h-24">
                    <Brain size={48} className="text-rose-400 animate-pulse" />
                 </div>
                 <p className="text-center text-zinc-300 font-medium">Moderate Stress</p>
                 <p className="text-center text-xs text-zinc-500 mt-1">Take 5 min to meditate before training.</p>
            </div>
        </div>

        {/* Trend Chart */}
        <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800">
            <h3 className="font-bold text-zinc-200 mb-6">Recovery Trend (7 Days)</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={WEEKLY_ACTIVITY_DATA}>
                    <defs>
                        <linearGradient id="colorRec" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#52525b" tick={{fill: '#52525b'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', color: '#f4f4f5' }}
                        itemStyle={{ color: '#22d3ee' }}
                    />
                    <Area type="monotone" dataKey="secondary" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorRec)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="bg-purple-900/20 border border-purple-900/50 p-4 rounded-xl flex items-start gap-3">
            <AlertCircle className="text-purple-500 shrink-0 mt-0.5" size={20} />
            <div>
                <h5 className="text-purple-500 font-bold text-sm">Injury Prevention Alert</h5>
                <p className="text-purple-200/70 text-sm">Your acute workload has spiked 15% this week. Consider reducing intensity on leg accessories to avoid tendon strain.</p>
            </div>
        </div>
    </div>
  );
};