import React, { useState } from 'react';
import Navigation from './components/Navigation';
import PostCard from './components/PostCard';
import PollCard from './components/PollCard';
import Profile from './components/Profile';
import Upload from './components/Upload';
import { ViewState } from './types';
import { MOCK_POSTS, MOCK_USERS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('FEED');
  const currentUser = MOCK_USERS['u1']; // Simulating logged-in user

  const renderContent = () => {
    switch (view) {
      case 'FEED':
        return (
          <div className="pb-24 animate-in fade-in duration-500">
            {/* Header */}
            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-black px-4 py-3 flex justify-between items-center">
              <svg width="110" height="28" viewBox="0 0 300 80" className="text-black">
                <path d="M60 5 L15 20 L15 60 L60 75" stroke="currentColor" strokeWidth="12" fill="none" strokeLinecap="square" />
                <path d="M240 5 L285 20 L285 60 L240 75" stroke="currentColor" strokeWidth="12" fill="none" strokeLinecap="square" />
                <text x="150" y="60" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="48" letterSpacing="4" fill="currentColor">ARCHV</text>
              </svg>
              <div className="text-[10px] font-mono border border-black px-2 py-1">BETA_V.0.9</div>
            </header>
            
            <div className="pt-0">
              {MOCK_POSTS.filter(p => p.type === 'image').map(post => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  user={MOCK_USERS[post.userId]} 
                />
              ))}
            </div>
            
            <div className="p-8 text-center text-gray-400">
               <span className="text-2xl block mb-2">...</span>
               <span className="text-[10px] uppercase tracking-widest">You're caught up</span>
            </div>
          </div>
        );

      case 'FIT_CHECK':
        return (
          <div className="pb-24 animate-in fade-in duration-500">
             <header className="sticky top-0 z-40 bg-black text-white border-b-2 border-white px-4 py-4 flex justify-between items-center">
              <div className="text-xl font-black tracking-widest uppercase">The Fit Check</div>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </header>

            <div className="pt-0">
              {MOCK_POSTS.filter(p => p.type === 'poll').map(post => (
                <PollCard 
                  key={post.id} 
                  post={post} 
                  user={MOCK_USERS[post.userId]} 
                />
              ))}
            </div>
          </div>
        );

      case 'UPLOAD':
        return <Upload />;

      case 'MY_ARCHV':
        return <Profile user={currentUser} />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <main className="max-w-md mx-auto min-h-screen border-x-0 md:border-x border-black shadow-2xl relative">
        {renderContent()}
        <Navigation currentView={view} setView={setView} />
      </main>
    </div>
  );
};

export default App;