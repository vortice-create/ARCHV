import React from 'react';

const Upload: React.FC = () => {
  return (
    <div className="h-screen flex flex-col p-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-4xl font-black uppercase tracking-tighter mb-8">ADD TO ARCHIVE</h2>
      
      <div className="flex-1 border-2 border-dashed border-black flex flex-col items-center justify-center mb-8 hover:bg-gray-50 transition-colors cursor-pointer group">
        <div className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-colors">
          <span className="text-3xl font-light">+</span>
        </div>
        <p className="font-bold uppercase tracking-widest text-sm">Tap to Select Image</p>
        <p className="font-mono text-xs text-gray-400 mt-2">HIGH RES ONLY. 1:1 or 4:5.</p>
        <input type="file" className="hidden" />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2">IDENTIFICATION</label>
          <input type="text" placeholder="MODEL NAME / YEAR" className="w-full p-4 border border-black font-mono text-sm placeholder:text-gray-300 focus:outline-none focus:bg-gray-50 rounded-none" />
        </div>
        
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2">NOTES</label>
          <textarea rows={3} placeholder="CONDITION / STORY / ORIGIN" className="w-full p-4 border border-black font-mono text-sm placeholder:text-gray-300 focus:outline-none focus:bg-gray-50 rounded-none"></textarea>
        </div>

        <button className="w-full py-4 bg-black text-white font-bold uppercase tracking-widest hover:bg-gray-900 transition-colors">
          CONFIRM UPLOAD
        </button>
      </div>
    </div>
  );
};

export default Upload;