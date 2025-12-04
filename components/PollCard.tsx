import React, { useState } from 'react';
import { Post, User } from '../types';
import ReactionBar from './ReactionBar';

interface PollCardProps {
  post: Post;
  user: User;
}

const PollCard: React.FC<PollCardProps> = ({ post, user }) => {
  const [hasVoted, setHasVoted] = useState(false);
  
  if (!post.pollOptions) return null;

  const { optionA, optionB, votesA, votesB, imageA, imageB } = post.pollOptions;
  const totalVotes = votesA + votesB;
  const percentA = Math.round((votesA / totalVotes) * 100);
  const percentB = 100 - percentA;

  return (
    <article className="w-full border-b-2 border-black mb-8 last:mb-24 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-black bg-black text-white">
        <div className="flex flex-col">
          <span className="font-bold text-sm uppercase tracking-widest">FIT CHECK REQUEST</span>
          <span className="text-[10px] text-gray-400 font-mono">BY {user.username}</span>
        </div>
        <div className="animate-pulse w-2 h-2 bg-white"></div>
      </div>

      {/* Question */}
      <div className="p-4 border-b border-black text-center">
        <h3 className="font-bold text-lg uppercase tracking-wider">{post.pollQuestion}</h3>
      </div>

      {/* Poll Area */}
      <div className="flex flex-col md:flex-row h-96 border-b border-black">
        {/* Option A */}
        <div 
          className="relative flex-1 border-b md:border-b-0 md:border-r border-black cursor-pointer group overflow-hidden"
          onClick={() => setHasVoted(true)}
        >
          <img src={imageA} alt={optionA} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
          
          <div className="absolute bottom-0 left-0 w-full bg-white border-t border-black p-2 flex justify-between items-center z-10">
             <span className="font-bold uppercase text-xs">{optionA}</span>
             {hasVoted && <span className="font-mono font-bold">{percentA}%</span>}
          </div>
          
          {hasVoted && (
             <div className="absolute bottom-10 left-0 w-full bg-black/50 h-full origin-bottom transition-all duration-700" style={{ height: `${percentA}%` }}></div>
          )}
        </div>

        {/* Option B */}
        <div 
          className="relative flex-1 cursor-pointer group overflow-hidden"
          onClick={() => setHasVoted(true)}
        >
          <img src={imageB} alt={optionB} className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>

           <div className="absolute bottom-0 left-0 w-full bg-white border-t border-black p-2 flex justify-between items-center z-10">
             <span className="font-bold uppercase text-xs">{optionB}</span>
             {hasVoted && <span className="font-mono font-bold">{percentB}%</span>}
          </div>

          {hasVoted && (
             <div className="absolute bottom-10 left-0 w-full bg-black/50 h-full origin-bottom transition-all duration-700" style={{ height: `${percentB}%` }}></div>
          )}
        </div>
      </div>

      <ReactionBar initialReactions={post.reactions} />
    </article>
  );
};

export default PollCard;