import { motion } from 'motion/react';
import { CommandOutput as CommandOutputType } from '../types';

interface CommandOutputProps {
  output: CommandOutputType;
  isLatest?: boolean;
}

export function CommandOutput({ output, isLatest }: CommandOutputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4"
    >
      {/* Command input line */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[#00ff88]">pratyush@portfolio</span>
        <span className="text-[#a0a0a0]">:</span>
        <span className="text-[#00ccff]">~</span>
        <span className="text-[#a0a0a0]">$</span>
        <span className="text-[#e3ffe5]">{output.command}</span>
      </div>

      {/* Command output */}
      <div className="pl-0 text-[#e3ffe5]">
        {output.output}
      </div>
    </motion.div>
  );
}
