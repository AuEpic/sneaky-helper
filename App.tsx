
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Checklist from './components/Checklist';
import AIAssistant from './components/AIAssistant';
import { GAME_DATA, REGIONS } from './constants';
import { Category } from './types';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('Mushrooms');
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const [activeRegion, setActiveRegion] = useState<string>('All');

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sasquatch_progress');
    if (saved) {
      try {
        setCollectedIds(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse progress");
      }
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('sasquatch_progress', JSON.stringify(collectedIds));
  }, [collectedIds]);

  const toggleCollected = (id: string) => {
    setCollectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const totalPossible = Object.values(GAME_DATA).flat().length;
  const currentTotal = collectedIds.length;
  const progressPercent = Math.round((currentTotal / totalPossible) * 100);

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Progress Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
            <h2 className="text-2xl font-black text-stone-900 mb-4 uppercase italic">Your Progress</h2>
            <div className="relative h-4 bg-stone-100 rounded-full overflow-hidden mb-4">
              <div 
                className="absolute top-0 left-0 h-full bg-emerald-500 transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <span className="text-4xl font-black text-emerald-600">{progressPercent}%</span>
                <p className="text-sm font-bold text-stone-500 uppercase tracking-tighter">Total Completion</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-stone-800">{currentTotal} / {totalPossible}</p>
                <p className="text-xs text-stone-400 font-bold uppercase">Items Found</p>
              </div>
            </div>
          </div>

          <AIAssistant />

          <div className="bg-amber-50 p-6 rounded-3xl border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-2 uppercase flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
              Scout Tip
            </h3>
            <p className="text-sm text-amber-700 italic">
              "The Sturgeon only shows up in the lower river after you've spotted the 'sleepy signals'. Try taking a nap near the water!"
            </p>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(Object.keys(GAME_DATA) as Category[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-bold uppercase transition ${
                  activeCategory === cat 
                    ? 'bg-emerald-600 text-white shadow-md scale-105' 
                    : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Region Filter (Example of advanced interaction) */}
          <div className="bg-stone-200/50 p-2 rounded-2xl flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-black uppercase text-stone-500 px-3 whitespace-nowrap">Region:</span>
            {['All', ...REGIONS].map(reg => (
              <button 
                key={reg}
                onClick={() => setActiveRegion(reg)}
                className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  activeRegion === reg ? 'bg-stone-800 text-white' : 'hover:bg-stone-300'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

          {/* List Component */}
          <Checklist 
            category={activeCategory}
            items={GAME_DATA[activeCategory].filter(item => activeRegion === 'All' || item.location.includes(activeRegion))}
            collectedIds={collectedIds}
            onToggle={toggleCollected}
          />

          {/* Map Teaser (Interactive Placeholder) */}
          <div className="bg-white p-8 rounded-3xl border-4 border-dashed border-stone-200 text-center space-y-4">
             <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-3xl">🗺️</div>
             <div>
               <h3 className="text-xl font-bold text-stone-800 uppercase italic tracking-tight">Interactive Map Coming Soon</h3>
               <p className="text-stone-500 text-sm max-w-md mx-auto">
                 We're currently scouting the forest to map every single treasure box and dig hole location precisely. For now, use the lists above!
               </p>
             </div>
             <button className="bg-emerald-100 hover:bg-emerald-200 text-emerald-700 px-6 py-2 rounded-full font-bold text-sm transition uppercase">
               Request Map Updates
             </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
