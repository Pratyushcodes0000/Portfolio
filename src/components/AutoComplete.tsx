import { motion } from 'motion/react';

interface AutoCompleteProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  position: { x: number; y: number };
}

export function AutoComplete({ suggestions, onSelect, position }: AutoCompleteProps) {
  if (suggestions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="absolute bg-[#1a1a1a] border border-[#00ff88] rounded-lg overflow-hidden shadow-lg z-50"
      style={{ 
        left: `${position.x}px`, 
        bottom: `${position.y}px`,
        minWidth: '200px'
      }}
    >
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion)}
          className="w-full px-4 py-2 text-left text-[#e3ffe5] hover:bg-[#00ff88] hover:text-[#0d0d0d] transition-colors text-sm"
        >
          {suggestion}
        </button>
      ))}
    </motion.div>
  );
}
