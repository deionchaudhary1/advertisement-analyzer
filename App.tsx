
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { QueryInput } from './components/QueryInput';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Loader } from './components/Loader';
import { analyzeAd } from './services/geminiService';
import type { AdAnalysisResult } from './types';
import { fileToBase64 } from './utils/fileUtils';
import { AnalyzeIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [query, setQuery] = useState<string>('');
  const [result, setResult] = useState<AdAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
    setResult(null); 
    setError(null);
  };

  const handleAnalyze = useCallback(async () => {
    if (!file || !query) {
      setError('Please upload a file and provide a query.');
      return;
    }
    
    if (file.type.startsWith('video/')) {
        setError('Video analysis is not supported in this demonstration due to browser limitations. Please upload an image.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const { base64, mimeType } = await fileToBase64(file);
      const analysisResult = await analyzeAd(base64, mimeType, query);
      setResult(analysisResult);
    } catch (e) {
      console.error(e);
      setError('An error occurred during analysis. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [file, query]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Column */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl flex flex-col h-full">
            <div className="flex-grow">
              <h2 className="text-2xl font-bold text-indigo-400 mb-4">1. Upload Ad Media</h2>
              <FileUpload onFileChange={handleFileChange} />
              
              <h2 className="text-2xl font-bold text-indigo-400 mt-8 mb-4">2. Specify Your Goal</h2>
              <QueryInput value={query} onChange={setQuery} />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={isLoading || !file || !query}
              className="mt-8 w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500"
            >
              {isLoading ? 'Analyzing...' : <> <AnalyzeIcon /> Analyze Ad </>}
            </button>
          </div>

          {/* Output Column */}
          <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold text-green-400 mb-4">3. AI-Powered Insights</h2>
            {error && <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">{error}</div>}
            {isLoading && <Loader />}
            {!isLoading && result && <ResultsDisplay result={result} />}
            {!isLoading && !result && !error && (
              <div className="text-center text-gray-400 py-16">
                <p className="text-lg">Your ad analysis will appear here.</p>
                <p className="text-sm mt-2">Upload an image and enter your query to get started.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
