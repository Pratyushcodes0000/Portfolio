export function ASCIIBanner() {
  return (
    <div className="text-[#00ff88] mb-6 select-none">
      <pre className="text-sm md:text-base leading-tight">
{`
    ____             __                __  
   / __ \\_________ _/ /___  ____  ____/ /_ 
  / /_/ / ___/ __ \`/ __/ / / / / / / ___/ __ \\
 / ____/ /  / /_/ / /_/ /_/ / /_/ (__  ) / / /
/_/   /_/   \\__,_/\\__/\\__, /\\__,_/____/_/ /_/ 
                     /____/                    
`}
      </pre>
      <div className="mt-4 text-[#e3ffe5]">
        <p>Welcome to <span className="text-[#00ccff]">My Portfolio CLI</span> v2.0.0</p>
        <p className="text-[#a0a0a0] mt-2">Type <span className="text-[#00ff88]">'help'</span> to get started</p>
      </div>
    </div>
  );
}
