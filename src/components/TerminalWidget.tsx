import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles, Copy, Check } from 'lucide-react';
import { terminalCommands } from '../data/portfolioData';

interface TerminalWidgetProps {
  isOpen?: boolean;
  onClose?: () => void;
  isEmbedded?: boolean;
}

interface CommandHistoryItem {
  id: string;
  command: string;
  output: string;
  timestamp: string;
}

export const TerminalWidget: React.FC<TerminalWidgetProps> = ({
  isOpen = true,
  onClose,
  isEmbedded = false
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      id: 'welcome',
      command: 'welcome',
      output: '⚡ Alex Morgan Dev Terminal v2.5.0 [x86_64-cloud-run]\nType "help" to view available developer CLI commands.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [copied, setCopied] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const output = terminalCommands[cmd] || `Command not recognized: "${cmd}". Type "help" for a list of valid commands.`;

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: input,
        output,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);

    setInput('');
  };

  const handleQuickCommand = (cmd: string) => {
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const output = terminalCommands[cmd] || `Command: ${cmd}`;
    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: cmd,
        output,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const copyTerminalOutput = () => {
    const text = history.map(item => `$ ${item.command}\n${item.output}`).join('\n\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isEmbedded && !isOpen) return null;

  const content = (
    <div className={`flex flex-col h-full bg-slate-950 text-slate-100 font-mono rounded-xl border border-slate-800 shadow-2xl overflow-hidden ${isEmbedded ? 'w-full h-[380px]' : 'w-full max-w-2xl h-[480px]'}`}>
      
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose}></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="text-xs text-slate-400 font-sans ml-2 flex items-center gap-1.5">
            <TerminalIcon className="w-3.5 h-3.5 text-sky-400" />
            alex-morgan ~ bash
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={copyTerminalOutput}
            className="text-xs text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors flex items-center gap-1"
            title="Copy logs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline text-[11px]">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
          {!isEmbedded && onClose && (
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Terminal History */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs sm:text-sm leading-relaxed">
        {history.map((item) => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-center gap-2 text-sky-400 font-semibold">
              <span className="text-emerald-400">user@alex-dev</span>
              <span className="text-slate-500">:</span>
              <span className="text-indigo-300">~</span>
              <span className="text-slate-200">$ {item.command}</span>
              <span className="ml-auto text-[10px] text-slate-600 font-normal">{item.timestamp}</span>
            </div>
            <pre className="text-slate-300 whitespace-pre-wrap font-mono pl-3 border-l-2 border-slate-800 text-xs sm:text-sm">
              {item.output}
            </pre>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Quick Command Pills */}
      <div className="px-3 py-2 bg-slate-900/80 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-xs no-scrollbar">
        <span className="text-[11px] text-slate-500 whitespace-nowrap">Try:</span>
        {['bio', 'skills', 'projects', 'contact', 'sudo hire', 'clear'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleQuickCommand(cmd)}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-sky-950 hover:text-sky-300 text-slate-300 border border-slate-700/60 transition-colors whitespace-nowrap text-[11px]"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Input Line */}
      <form onSubmit={handleCommandSubmit} className="flex items-center px-4 py-2.5 bg-slate-900 border-t border-slate-800">
        <span className="text-emerald-400 mr-2 text-sm font-bold">❯</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command ('help', 'skills', 'projects')..."
          className="flex-1 bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none text-xs sm:text-sm"
        />
        <button type="submit" className="text-slate-500 hover:text-sky-400 p-1">
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  );

  if (isEmbedded) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      {content}
    </div>
  );
};
