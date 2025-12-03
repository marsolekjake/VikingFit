import React from 'react';
import { RECENT_WORKOUTS } from '../constants';
import { Dumbbell, Clock, Flame, ChevronRight, Play } from 'lucide-react';

export const Workouts: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
        <header>
          <h2 className="text-3xl font-bold text-zinc-100">Workouts</h2>
          <p className="text-zinc-400">Manage your training plan and history.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Plan */}
            <div className="lg:col-span-2 relative h-64 rounded-2xl overflow-hidden group cursor-pointer">
                <img 
                    src="https://picsum.photos/800/400?grayscale" 
                    alt="Workout" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                    <span className="bg-purple-600 text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">RECOMMENDED</span>
                    <h3 className="text-2xl font-black text-white uppercase italic">Strength Protocol</h3>
                    <p className="text-zinc-300 text-sm max-w-lg mt-1 mb-4">A 4-day split focusing on compound power movements. Ideal for intermediate lifters.</p>
                    <button className="flex items-center gap-2 bg-white text-zinc-900 px-6 py-2 rounded-lg font-bold hover:bg-purple-50 transition-colors">
                        <Play size={18} fill="currentColor" /> Start Session
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 flex flex-col gap-4">
                <h3 className="font-bold text-zinc-200">Weekly Volume</h3>
                <div className="flex-1 flex flex-col justify-center items-center">
                    <span className="text-5xl font-black text-purple-500">42,500</span>
                    <span className="text-zinc-500 text-sm uppercase tracking-widest">Kg Lifted</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-zinc-950/50 p-2 rounded">
                        <span className="block text-xl font-bold text-white">4</span>
                        <span className="text-xs text-zinc-500">Workouts</span>
                    </div>
                    <div className="bg-zinc-950/50 p-2 rounded">
                        <span className="block text-xl font-bold text-white">3.5h</span>
                        <span className="text-xs text-zinc-500">Time</span>
                    </div>
                </div>
            </div>
        </div>

        {/* History List */}
        <h3 className="text-xl font-bold text-zinc-200 mt-4">Recent Sessions</h3>
        <div className="space-y-3">
            {RECENT_WORKOUTS.map((workout) => (
                <div key={workout.id} className="bg-zinc-900 hover:bg-zinc-800 transition-colors p-4 rounded-xl border border-zinc-800 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-zinc-800 rounded-lg text-zinc-300 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <Dumbbell size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-zinc-200">{workout.title}</h4>
                            <div className="flex items-center gap-4 text-xs text-zinc-500 mt-1">
                                <span className="flex items-center gap-1"><Clock size={12}/> {workout.durationMin} min</span>
                                <span className="flex items-center gap-1"><Flame size={12}/> {workout.caloriesBurned} kcal</span>
                                <span>{workout.date}</span>
                            </div>
                        </div>
                    </div>
                    <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                        <ChevronRight />
                    </button>
                </div>
            ))}
        </div>
    </div>
  );
};