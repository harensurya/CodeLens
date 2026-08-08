import React, { useState } from 'react';
import { DiffEditor } from '@monaco-editor/react';
import { Shield, Bug, Activity, Zap, CheckCircle2, AlertTriangle, Info, XCircle } from 'lucide-react';

export default function AnalysisDashboard({ result, originalCode, language }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'complexity', label: 'Complexity' },
    { id: 'bugs', label: 'Bugs' },
    { id: 'security', label: 'Security' },
    { id: 'quality', label: 'Quality' },
    { id: 'suggestions', label: 'Suggestions' },
    { id: 'improved', label: 'Improved Code' }
  ];

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const renderSeverityIcon = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high': return <XCircle className="w-5 h-5 text-danger" />;
      case 'medium': return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'low': return <Info className="w-5 h-5 text-primary" />;
      default: return <Info className="w-5 h-5 text-textMuted" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <div className="flex overflow-x-auto border-b border-border hide-scrollbar bg-background/50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.id 
                ? 'border-primary text-white' 
                : 'border-transparent text-textMuted hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex-grow overflow-y-auto p-6 custom-scrollbar">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">{result.summary}</h2>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-border"
                      strokeWidth="3"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className={getScoreColor(result.score)}
                      strokeDasharray={`${result.score}, 100`}
                      strokeWidth="3"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute text-xl font-bold text-white">{result.score}</div>
                </div>
                <span className="text-xs text-textMuted mt-1">Overall Score</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card p-4 flex flex-col items-center text-center">
                <Activity className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs text-textMuted">Complexity</span>
                <span className="font-bold text-white mt-1">{result.complexity.time}</span>
              </div>
              <div className="card p-4 flex flex-col items-center text-center">
                <Shield className="w-6 h-6 text-success mb-2" />
                <span className="text-xs text-textMuted">Security</span>
                <span className="font-bold text-white mt-1">{result.security.length === 0 ? 'Good' : `${result.security.length} Issues`}</span>
              </div>
              <div className="card p-4 flex flex-col items-center text-center">
                <Bug className="w-6 h-6 text-warning mb-2" />
                <span className="text-xs text-textMuted">Bugs</span>
                <span className="font-bold text-white mt-1">{result.bugs.length}</span>
              </div>
              <div className="card p-4 flex flex-col items-center text-center">
                <CheckCircle2 className="w-6 h-6 text-primary mb-2" />
                <span className="text-xs text-textMuted">Quality</span>
                <span className="font-bold text-white mt-1">{result.quality.readability}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'complexity' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-white mb-4">Complexity Analysis</h3>
            <div className="card p-5 space-y-4">
              <div>
                <h4 className="text-sm text-textMuted uppercase tracking-wider font-semibold">Time Complexity</h4>
                <div className="text-2xl font-mono text-primary mt-1">{result.complexity.time}</div>
              </div>
              <div>
                <h4 className="text-sm text-textMuted uppercase tracking-wider font-semibold">Space Complexity</h4>
                <div className="text-2xl font-mono text-primary mt-1">{result.complexity.space}</div>
              </div>
              <div className="pt-4 border-t border-border">
                <h4 className="text-sm font-medium text-white mb-2">Explanation</h4>
                <p className="text-textMuted text-sm">{result.complexity.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bugs' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white mb-4">Detected Bugs</h3>
            {result.bugs.length === 0 ? (
              <div className="text-center py-8 text-textMuted">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-3" />
                <p>No bugs detected! Great job.</p>
              </div>
            ) : (
              result.bugs.map((bug, i) => (
                <div key={i} className="card p-4 flex items-start space-x-3">
                  <div className="mt-1">{renderSeverityIcon(bug.severity)}</div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-white">{bug.severity}</span>
                      <span className="text-xs px-2 py-0.5 bg-background rounded text-textMuted">Line {bug.line}</span>
                    </div>
                    <p className="text-sm text-textMain mt-1">{bug.explanation}</p>
                    <div className="mt-2 text-sm bg-primary/10 text-primary p-2 rounded border border-primary/20">
                      <strong>Fix:</strong> {bug.suggestion}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white mb-4">Security Analysis</h3>
            {result.security.length === 0 ? (
              <div className="text-center py-8 text-textMuted">
                <Shield className="w-12 h-12 text-success mx-auto mb-3" />
                <p>No obvious security vulnerabilities detected.</p>
                <p className="text-xs mt-2 opacity-60">Note: This is not a complete security audit.</p>
              </div>
            ) : (
              result.security.map((sec, i) => (
                <div key={i} className="card p-4 flex items-start space-x-3 border-l-4 border-l-danger">
                  <div className="mt-1">{renderSeverityIcon(sec.severity)}</div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-white">{sec.severity}</span>
                      <span className="text-xs px-2 py-0.5 bg-background rounded text-textMuted">Line {sec.line}</span>
                    </div>
                    <p className="text-sm text-textMain mt-1">{sec.explanation}</p>
                    <div className="mt-2 text-sm bg-danger/10 text-danger p-2 rounded border border-danger/20">
                      <strong>Recommendation:</strong> {sec.suggestion}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-white mb-4">Code Quality</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(result.quality).map(([key, value]) => (
                <div key={key} className="card p-4 flex justify-between items-center">
                  <span className="text-sm text-textMuted capitalize">{key.replace('_', ' ')}</span>
                  <span className="font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white mb-4">AI Recommendations</h3>
            {result.suggestions.length === 0 ? (
               <div className="text-textMuted">No suggestions available.</div>
            ) : (
              result.suggestions.map((sug, i) => (
                <div key={i} className="card p-4 border-l-4 border-l-primary">
                  <h4 className="font-medium text-white flex items-center">
                    <Zap className="w-4 h-4 mr-2 text-primary" /> {sug.title}
                  </h4>
                  <p className="text-sm text-textMuted mt-2">{sug.description}</p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'improved' && (
          <div className="h-full flex flex-col min-h-[400px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-white">Code Comparison</h3>
            </div>
            <div className="flex-grow border border-border rounded overflow-hidden">
              <DiffEditor
                height="100%"
                language={language}
                theme="vs-dark"
                original={originalCode}
                modified={result.improvedCode}
                options={{
                  renderSideBySide: true,
                  readOnly: true,
                  minimap: { enabled: false },
                  fontFamily: "'Fira Code', monospace",
                  fontSize: 13
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
