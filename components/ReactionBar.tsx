import React, { useState } from 'react';
import { Reactions } from '../types';

interface ReactionBarProps {
  initialReactions: Reactions;
}

const ReactionBar: React.FC<ReactionBarProps> = ({ initialReactions }) => {
  const [counts, setCounts] = useState<Reactions>(initialReactions);
  const [active, setActive] = useState<keyof Reactions | null>(null);

  const handleReaction = (type: keyof Reactions) => {
    setCounts((prev) => ({
      ...prev,
      [type]: prev[type] + 1,
    }));
    setActive(type);
  };

  return (
    <div className="flex w-full border-t border-black divide-x divide-black">
      <button 
        onClick={() => handleReaction('fire')}
        className={`flex-1 flex items-center justify-center py-4 hover:bg-black hover:text-white transition-colors duration-200 group ${active === 'fire' ? 'bg-black text-white' : 'bg-white text-black'}`}
      >
        <span className="text-xl mr-2">🔥</span>
        <span className="font-mono text-xs font-bold tracking-tighter">{counts.fire}</span>
      </button>

      <button 
        onClick={() => handleReaction('love')}
        className={`flex-1 flex items-center justify-center py-4 hover:bg-black hover:text-white transition-colors duration-200 group ${active === 'love' ? 'bg-black text-white' : 'bg-white text-black'}`}
      >
        <span className="text-xl mr-2">❤️</span>
        <span className="font-mono text-xs font-bold tracking-tighter">{counts.love}</span>
      </button>

      <button 
        onClick={() => handleReaction('need')}
        className={`flex-1 flex items-center justify-center py-4 hover:bg-black hover:text-white transition-colors duration-200 group ${active === 'need' ? 'bg-black text-white' : 'bg-white text-black'}`}
      >
        <span className="text-xl mr-2">🤲</span>
        <span className="font-mono text-xs font-bold tracking-tighter">{counts.need}</span>
      </button>

      <button 
        onClick={() => handleReaction('want')}
        className={`flex-1 flex items-center justify-center py-4 hover:bg-black hover:text-white transition-colors duration-200 group ${active === 'want' ? 'bg-black text-white' : 'bg-white text-black'}`}
      >
        <span className="text-xl mr-2">👁️</span>
        <span className="font-mono text-xs font-bold tracking-tighter">{counts.want}</span>
      </button>
    </div>
  );
};

export default ReactionBar;