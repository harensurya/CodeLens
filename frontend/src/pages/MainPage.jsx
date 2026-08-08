import React, { useState } from 'react';
import EditorPane from '../components/EditorPane';
import AnalysisDashboard from '../components/AnalysisDashboard';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function MainPage() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError('Please enter some code to analyze.');
      return;
    }
    
    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const response = await axios.post(`${API_URL}/api/review`, {
        language,
        code
      });
      setAnalysisResult(response.data);
    } catch (err) {
      console.error(err);
      setError('Unable to analyze code. Please check your backend connection and API configuration.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadExample = (lang) => {
    setLanguage(lang);
    if (lang === 'python') {
      setCode(`def calculate_sum(numbers):\n    total = 0\n    for i in range(len(numbers)):\n        total += numbers[i]\n    return total\n\ncalculate_sum([1,2,3,4,5])`);
    } else if (lang === 'javascript') {
      setCode(`function findDuplicate(arr) {\n  for (let i = 0; i < arr.length; i++) {\n    for (let j = i + 1; j < arr.length; j++) {\n      if (arr[i] === arr[j]) return true;\n    }\n  }\n  return false;\n}`);
    } else if (lang === 'c') {
        setCode(`#include <stdio.h>\n#include <string.h>\n\nvoid greet(char *input) {\n    char buffer[50];\n    strcpy(buffer, input); // Potential overflow\n    printf("Hello %s\\n", buffer);\n}`);
    } else {
        setCode('');
    }
  };

  return (
    <div className="flex-grow flex flex-col lg:flex-row gap-6 mt-4">
      <div className="lg:w-1/2 flex flex-col h-[80vh]">
        <EditorPane 
          code={code} 
          setCode={setCode} 
          language={language} 
          setLanguage={setLanguage} 
          onAnalyze={handleAnalyze}
          onLoadExample={() => loadExample(language)}
          onClear={() => { setCode(''); setAnalysisResult(null); setError(null); }}
          isAnalyzing={isAnalyzing}
        />
      </div>
      
      <div className="lg:w-1/2 flex flex-col h-[80vh] bg-surface border border-border rounded-lg overflow-hidden shadow-sm">
        {isAnalyzing ? (
          <div className="flex flex-col items-center justify-center h-full text-textMuted space-y-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-2">Analyzing your code...</h3>
              <ul className="text-sm space-y-1 text-left">
                <li><span className="text-success">✓</span> Parsing source</li>
                <li><span className="text-success">✓</span> Checking complexity</li>
                <li className="animate-pulse text-primary">⟳ Detecting bugs</li>
                <li className="text-textMuted">⟳ Running security analysis</li>
                <li className="text-textMuted">⟳ Generating recommendations</li>
              </ul>
            </div>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="text-danger mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-white mb-2">Unable to analyze code</h3>
            <p className="text-sm text-textMuted max-w-md mx-auto whitespace-pre-line">{error}</p>
          </div>
        ) : analysisResult ? (
          <AnalysisDashboard result={analysisResult} originalCode={code} language={language} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-textMuted">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <p>Paste your code and click Analyze to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
}
