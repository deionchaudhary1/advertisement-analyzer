
import React from 'react';
import type { AdAnalysisResult } from '../types';
import { LightbulbIcon } from './IconComponents';

interface ResultsDisplayProps {
  result: AdAnalysisResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-green-400 mb-2">Analysis</h3>
        <div className="bg-gray-900/50 p-4 rounded-lg prose prose-invert prose-p:text-gray-300 max-w-none">
          {result.analysis.split('\n').map((paragraph, index) => (
             <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xl font-bold text-green-400 mb-2">Creative Recommendations</h3>
        <ul className="space-y-3">
          {result.recommendations.map((rec, index) => (
            <li key={index} className="bg-gray-900/50 p-4 rounded-lg flex items-start gap-4">
              <div className="flex-shrink-0 text-yellow-400 mt-1">
                <LightbulbIcon />
              </div>
              <p className="text-gray-300">{rec}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
