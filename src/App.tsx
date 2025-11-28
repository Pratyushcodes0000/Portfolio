import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { MatrixRain } from './components/MatrixRain';
import { TerminalHeader } from './components/TerminalHeader';
import { ASCIIBanner } from './components/ASCIIBanner';
import { CommandOutput } from './components/CommandOutput';
import { AutoComplete } from './components/AutoComplete';
import { LoadingDots } from './components/LoadingDots';
import { commandData, availableCommands } from './utils/commands';
import { CommandOutput as CommandOutputType } from './types';

export default function App() {
  const [outputs, setOutputs] = useState<CommandOutputType[]>([]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [cursorVisible, setCursorVisible] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const outputEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [outputs]);

  // Focus input on mount and when clicking terminal
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Cursor blink effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  const downloadPDF = ()=>{
  const link = document.createElement('a');
  link.href = '/resume.pdf';       // Path to your real PDF
  link.download = 'Pratyush_Resume.pdf';
  link.click();
  }


  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    if (!trimmedCmd) return;

    // Add to history
    setCommandHistory((prev) => [...prev, trimmedCmd]);
    setHistoryIndex(-1);

    // Handle clear command
    if (trimmedCmd === 'clear') {
      setOutputs([]);
      setInput('');
      setShowBanner(false);
      setTimeout(() => setShowBanner(true), 100);
      return;
    }

    // Simulate loading
    setIsLoading(true);
    
    setTimeout(() => {
      let output: React.ReactNode;

      switch (trimmedCmd) {
        case 'help':
          output = commandData.help();
          break;
        case 'about':
          output = commandData.about();
          break;
        case 'projects':
          output = commandData.projects();
          break;
        case 'skills':
          output = commandData.skills();
          break;
        case 'contact':
          output = commandData.contact();
          break;
        case 'social':
          output = commandData.social();
          break;
        case 'resume':
          output = commandData.resume();
          break;
        case 'history':
          output = commandData.history(commandHistory);
          break;
        case 'gui':
          output = commandData.gui();
          break;
        default:
          output = commandData.error(trimmedCmd);
      }

      const newOutput: CommandOutputType = {
        id: Date.now().toString(),
        command: trimmedCmd,
        output,
        timestamp: new Date(),
      };

      setOutputs((prev) => [...prev, newOutput]);
      setInput('');
      setIsLoading(false);
    }, 300 + Math.random() * 200);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setSuggestions([]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
        setSuggestions([]);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 
          ? commandHistory.length - 1 
          : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    
    // Auto-complete suggestions
    if (value.trim()) {
      const matches = availableCommands.filter((cmd) =>
        cmd.startsWith(value.toLowerCase())
      );
      setSuggestions(matches);
    } else {
      setSuggestions([]);
    }
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center p-4 md:p-8 relative">
      <MatrixRain />
      
      {/* GUI Mode Button */}
      <button
        onClick={() => handleCommand('gui')}
        className="fixed top-6 right-6 z-10 px-4 py-2 bg-[#1a1a1a] border border-[#00ff88] rounded-lg text-[#00ff88] hover:bg-[#00ff88] hover:text-[#0d0d0d] transition-all text-sm shadow-lg"
      >
        GUI Mode
      </button>

      {/* Terminal Window */}
      <div className="w-full max-w-5xl z-10">
        <div className="bg-[#0d0d0d] rounded-xl border border-[#2a2a2a] shadow-2xl border-glow">
          <TerminalHeader />
          
          <div
            ref={terminalRef}
            onClick={handleTerminalClick}
            className="p-6 md:p-8 h-[70vh] md:h-[600px] overflow-y-auto cursor-text"
          >
            {/* Banner */}
            {showBanner && <ASCIIBanner />}

            {/* Command outputs */}
            <div className="space-y-4">
              {outputs.map((output) => (
                <CommandOutput key={output.id} output={output} />
              ))}
            </div>

            {/* Loading indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#00ff88]">pratyush@portfolio</span>
                <span className="text-[#a0a0a0]">:</span>
                <span className="text-[#00ccff]">~</span>
                <span className="text-[#a0a0a0]">$</span>
                <LoadingDots />
              </div>
            )}

            {/* Input line */}
            <div className="relative">
              <div className="inline-flex items-center gap-2">
                <span className="text-[#00ff88]">pratyush@portfolio</span>
                <span className="text-[#a0a0a0]">:</span>
                <span className="text-[#00ccff]">~</span>
                <span className="text-[#a0a0a0]">$</span>
                <span className="text-[#e3ffe5]">{input}</span>
                <span
                  className={`inline-block w-2 h-5 bg-[#00ff88] ${
                    cursorVisible ? 'opacity-100' : 'opacity-0'
                  } transition-opacity`}
                />
              </div>
              
              {/* Hidden input for keyboard interaction */}
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
                className="absolute inset-0 w-full opacity-0 cursor-default"
                autoFocus
                spellCheck={false}
                autoComplete="off"
              />

              {/* Auto-complete dropdown */}
              {suggestions.length > 0 && (
                <AutoComplete
                  suggestions={suggestions}
                  onSelect={(suggestion) => {
                    setInput(suggestion);
                    setSuggestions([]);
                    inputRef.current?.focus();
                  }}
                  position={{ x: 0, y: 40 }}
                />
              )}
            </div>

            <div ref={outputEndRef} />
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-4 text-center text-[#a0a0a0] text-sm">
          <p>
            Press <span className="text-[#00ccff]">Tab</span> for auto-completion, 
            <span className="text-[#00ccff]"> ↑/↓</span> for history
          </p>
        </div>
      </div>
    </div>
  );
}
