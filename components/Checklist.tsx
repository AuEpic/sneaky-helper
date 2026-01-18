
import React from 'react';
import { Collectible, Category } from '../types';

interface ChecklistProps {
  items: Collectible[];
  category: Category;
  collectedIds: string[];
  onToggle: (id: string) => void;
}

const Checklist: React.FC<ChecklistProps> = ({ items, category, collectedIds, onToggle }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="bg-emerald-50 px-6 py-4 border-b border-stone-200 flex justify-between items-center">
        <h3 className="font-bold text-emerald-900 text-lg uppercase tracking-wide">{category}</h3>
        <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
          {collectedIds.filter(id => items.some(i => i.id === id)).length} / {items.length}
        </span>
      </div>
      <div className="divide-y divide-stone-100 max-h-[500px] overflow-y-auto">
        {items.length === 0 ? (
          <div className="p-8 text-center text-stone-400 text-sm">No items found in this region.</div>
        ) : items.map((item) => {
          const isCollected = collectedIds.includes(item.id);
          return (
            <div 
              key={item.id} 
              className={`p-4 flex items-start gap-4 hover:bg-stone-50 transition cursor-pointer ${isCollected ? 'opacity-60' : ''}`}
              onClick={() => onToggle(item.id)}
            >
              <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors flex-shrink-0 ${isCollected ? 'bg-emerald-500 border-emerald-500' : 'border-stone-300'}`}>
                {isCollected && (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <h4 className={`font-bold truncate ${isCollected ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                    {item.name}
                  </h4>
                  <div className="flex gap-1 flex-shrink-0">
                    {item.extraInfo && (
                      <span className="text-[11px] bg-stone-800 text-white px-2 py-0.5 rounded font-mono font-bold">
                        {item.extraInfo}
                      </span>
                    )}
                    {item.rarity && (
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-tighter ${
                        item.rarity === 'Legendary' ? 'bg-amber-100 text-amber-700' :
                        item.rarity === 'Rare' ? 'bg-blue-100 text-blue-700' :
                        'bg-stone-100 text-stone-600'
                      }`}>
                        {item.rarity}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-stone-500 mt-0.5 italic">{item.location}</p>
                {!isCollected && <p className="text-sm text-stone-600 mt-1">{item.description}</p>}
                {item.requirements && !isCollected && (
                  <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-rose-600 uppercase">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z"/></svg>
                    Req: {item.requirements}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Checklist;
