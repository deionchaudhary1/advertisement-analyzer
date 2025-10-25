
import React from 'react';

interface QueryInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const QueryInput: React.FC<QueryInputProps> = ({ value, onChange }) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g., Analyze the emotional impact on young adults and suggest ads that evoke a sense of adventure."
      className="w-full h-32 p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-200 resize-none transition-colors duration-200"
    />
  );
};
