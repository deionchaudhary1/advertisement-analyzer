
import React from 'react';
import { LogoIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <LogoIcon />
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              AI Ad Analyzer
            </h1>
          </div>
          <p className="hidden md:block text-gray-400">Powered by Gemini</p>
        </div>
      </div>
    </header>
  );
};
