import React from 'react';
import Editor from '@monaco-editor/react';
import { Play, Trash2, FileCode2 } from 'lucide-react';

export default function EditorPane({ code, setCode, language, setLanguage, onAnalyze, onLoadExample, onClear, isAnalyzing }) {
  const languages = [
    { id: 'python', name: 'Python' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'java', name: 'Java' },
    { id: 'cpp', name: 'C++' },
    { id: 'c', name: 'C' },
  ];

  return (
    <div className="flex flex-col h-full card">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background/50">
        <div className="flex items-center space-x-2">
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-surface border border-border text-sm rounded px-2 py-1 outline-none focus:ring-1 focus:ring-primary text-white"
          >
            {languages.map(lang => (
              <option key={lang.id} value={lang.id}>{lang.name}</option>
            ))}
          </select>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={onLoadExample}
            className="text-xs flex items-center px-2 py-1 text-textMuted hover:text-white transition-colors"
            title="Load Example"
          >
            <FileCode2 className="w-4 h-4 mr-1" /> Example
          </button>
          <button 
            onClick={onClear}
            className="text-xs flex items-center px-2 py-1 text-textMuted hover:text-danger transition-colors"
            title="Clear"
          >
            <Trash2 className="w-4 h-4 mr-1" /> Clear
          </button>
          <button 
            onClick={onAnalyze}
            disabled={isAnalyzing || !code.trim()}
            className="text-xs flex items-center px-3 py-1 bg-primary text-background font-medium rounded hover:bg-blue-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Play className="w-4 h-4 mr-1 fill-current" /> Analyze Code
          </button>
        </div>
      </div>
      
      <div className="flex-grow">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'Fira Code', monospace",
            wordWrap: 'on',
            scrollBeyondLastLine: false,
            smoothScrolling: true,
            padding: { top: 16 }
          }}
          loading={<div className="flex h-full items-center justify-center text-textMuted">Loading Editor...</div>}
        />
      </div>
    </div>
  );
}
