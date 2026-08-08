import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Code2 } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-border bg-surface px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="bg-primary/10 p-2 rounded-lg">
          <Code2 className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">CodeLens</h1>
          <p className="text-xs text-textMuted font-medium">AI Code Review Assistant</p>
        </div>
      </div>
      
      <nav className="hidden md:flex items-center space-x-6">
        <Link to="/" className="text-sm font-medium hover:text-white transition-colors">Review Code</Link>
        <span className="text-sm font-medium text-textMuted cursor-not-allowed">History</span>
        <span className="text-sm font-medium text-textMuted cursor-not-allowed">About</span>
      </nav>
      
      <div>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center space-x-2 text-textMuted hover:text-white transition-colors"
        >
          <Github className="w-5 h-5" />
          <span className="text-sm font-medium hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
}
