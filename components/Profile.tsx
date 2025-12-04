import React from 'react';
import { User } from '../types';
import { MY_COLLECTION_IMAGES } from '../constants';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="pb-24 animate-in fade-in duration-500">
      {/* Profile Header */}
      <div className="border-b-2 border-black p-6 bg-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-1">{user.username}</h1>
            <p className="text-xs font-mono text-gray-500">{user.handle}</p>
          </div>
          <div className="w-16 h-16 bg-black flex items-center justify-center text-white">
             <span className="font-black text-2xl">{user.username.charAt(0)}</span>
          </div>
        </div>
        
        <p className="text-sm font-bold uppercase tracking-wide mb-6 max-w-md">
          {user.bio}
        </p>

        <div className="flex space-x-8">
           <div>
             <span className="block text-2xl font-black">{user.collectionCount}</span>
             <span className="text-[10px] uppercase tracking-widest text-gray-500">PAIRS ARCHIVED</span>
           </div>
           <div>
             <span className="block text-2xl font-black">1.2k</span>
             <span className="text-[10px] uppercase tracking-widest text-gray-500">APPRECIATION</span>
           </div>
        </div>
      </div>

      {/* Filter / Sort Bar */}
      <div className="flex border-b-2 border-black">
        <button className="flex-1 py-3 text-xs font-bold uppercase tracking-widest bg-black text-white">GRID</button>
        <button className="flex-1 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-100 border-l border-black">LIST</button>
        <button className="flex-1 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-100 border-l border-black">INFO</button>
      </div>

      {/* The Stash Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-[1px] bg-black border-b border-black">
        {MY_COLLECTION_IMAGES.map((img, idx) => (
          <div key={idx} className="relative aspect-square bg-white group cursor-pointer overflow-hidden">
             <img src={img} alt="Collection Item" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale" />
             <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 font-mono text-white text-xs bg-black px-2 py-1">
                  ITEM_{idx + 1 < 10 ? `00${idx + 1}` : `0${idx + 1}`}
                </span>
             </div>
          </div>
        ))}
      </div>
      
      <div className="p-8 text-center">
        <p className="text-[10px] font-mono uppercase">END OF ARCHIVE</p>
      </div>
    </div>
  );
};

export default Profile;