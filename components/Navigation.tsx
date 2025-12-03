import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Dumbbell, Utensils, HeartPulse, Bot, Menu, X } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const NavItem = ({ 
  view, 
  current, 
  icon: Icon, 
  label, 
  onClick 
}: { 
  view: ViewState; 
  current: ViewState; 
  icon: React.ElementType; 
  label: string; 
  onClick: () => void 
}) => {
  const isActive = view === current;
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-3 w-full p-3 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-purple-600/20 text-purple-400 border border-purple-600/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]' 
          : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
      }`}
    >
      <Icon size={20} />
      <span className="font-semibold tracking-wide">{label}</span>
    </button>
  );
};

export const Navigation: React.FC<NavigationProps> = ({ currentView, setView, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const navItems = [
    { view: ViewState.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { view: ViewState.WORKOUTS, label: 'Workouts', icon: Dumbbell },
    { view: ViewState.NUTRITION, label: 'Nutrition', icon: Utensils },
    { view: ViewState.RECOVERY, label: 'Recovery', icon: HeartPulse },
    { view: ViewState.COACH, label: 'AI Coach', icon: Bot },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 flex items-center justify-between px-4 z-50">
        <h1 className="text-xl font-black tracking-tighter text-purple-500">FITTRACK</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-zinc-200">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar / Drawer */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-zinc-950 border-r border-zinc-800 transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:h-screen
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col p-6">
          <div className="hidden lg:flex items-center space-x-2 mb-10">
             <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
                <span className="font-bold text-zinc-50">F</span>
             </div>
             <h1 className="text-2xl font-black tracking-tighter text-zinc-100">FIT<span className="text-purple-500">TRACK</span></h1>
          </div>

          <nav className="flex-1 space-y-2 mt-16 lg:mt-0">
            {navItems.map((item) => (
              <NavItem
                key={item.view}
                view={item.view}
                current={currentView}
                icon={item.icon}
                label={item.label}
                onClick={() => {
                  setView(item.view);
                  setIsMobileMenuOpen(false);
                }}
              />
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-zinc-800">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 overflow-hidden">
                    <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover" />
                </div>
                <div>
                    <p className="text-sm font-bold text-zinc-200">Alex Anderson</p>
                    <p className="text-xs text-purple-400">Pro Member</p>
                </div>
            </div>
          </div>
        </div>
      </aside>
      
      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};