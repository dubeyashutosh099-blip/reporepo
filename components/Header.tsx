
import React from 'react';
import { CameraIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="w-full max-w-7xl text-center py-4">
      <div className="flex items-center justify-center gap-4">
        <div className="p-2 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-lg">
           <CameraIcon className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          AI Portrait <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Generator</span>
        </h1>
      </div>
      <p className="mt-3 text-lg text-gray-400 max-w-2xl mx-auto">
        Transform your photos into stunning, professional-grade portraits with the power of AI.
      </p>
    </header>
  );
};
