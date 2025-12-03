import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Nutrition } from './components/Nutrition';
import { Workouts } from './components/Workouts';
import { Recovery } from './components/Recovery';
import { VikingCoach } from './components/VikingCoach';
import { ViewState } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard />;
      case ViewState.NUTRITION:
        return <Nutrition />;
      case ViewState.WORKOUTS:
        return <Workouts />;
      case ViewState.RECOVERY:
        return <Recovery />;
      case ViewState.COACH:
        return <VikingCoach />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-purple-500/30 selection:text-purple-200">
      <Navigation 
        currentView={currentView} 
        setView={setCurrentView} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main className="flex-1 p-4 lg:p-8 pt-20 lg:pt-8 overflow-x-hidden w-full max-w-7xl mx-auto">
        {renderView()}
      </main>
    </div>
  );
}

export default App;