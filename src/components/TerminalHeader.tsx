export function TerminalHeader() {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#1a1a1a] border-b border-[#2a2a2a] rounded-t-xl">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-110 transition-all cursor-pointer" />
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:brightness-110 transition-all cursor-pointer" />
        <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:brightness-110 transition-all cursor-pointer" />
      </div>
      <div className="text-[#a0a0a0] text-sm">pratyush@portfolio ~ zsh</div>
      <div className="w-16" /> {/* Spacer for centering */}
    </div>
  );
}
