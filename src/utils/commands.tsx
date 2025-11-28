export const commandData = {
  help: () => (
    <div className="space-y-2">
      <p className="text-[#00ccff] mb-3">Available Commands:</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">help</span>
          <span className="text-[#a0a0a0]">Show this help message</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">about</span>
          <span className="text-[#a0a0a0]">Learn more about me</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">projects</span>
          <span className="text-[#a0a0a0]">View my projects</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">skills</span>
          <span className="text-[#a0a0a0]">Check out my skills</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">contact</span>
          <span className="text-[#a0a0a0]">Get in touch with me</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">social</span>
          <span className="text-[#a0a0a0]">View my social links</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">resume</span>
          <span className="text-[#a0a0a0]">Download my resume</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">clear</span>
          <span className="text-[#a0a0a0]">Clear the terminal</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">history</span>
          <span className="text-[#a0a0a0]">View command history</span>
        </div>
        <div className="flex gap-3">
          <span className="text-[#00ff88] min-w-[120px]">gui</span>
          <span className="text-[#a0a0a0]">Switch to GUI mode</span>
        </div>
      </div>
      <p className="text-[#a0a0a0] mt-4 text-sm">Tip: Press <span className="text-[#00ccff]">Tab</span> for auto-completion, <span className="text-[#00ccff]">↑/↓</span> for history</p>
    </div>
  ),

  about: () => (
    <div className="space-y-3">
      <p className="text-[#00ccff]">$ whoami</p>
      <div className="space-y-2 pl-4 border-l-2 border-[#00ff88]">
        <p>Hey there! I'm <span className="text-[#00ff88]">Pratyush</span>, a full-stack developer and UI/UX enthusiast.</p>
        <p>I build elegant, performant web applications with a focus on user experience and clean code.</p>
        <p className="text-[#a0a0a0] text-sm mt-3">
          Based in <span className="text-[#00ccff]">India</span> | 
          Currently working on <span className="text-[#00ccff]">AI-powered tools & designing robust System</span> | 
          Open to <span className="text-[#00ccff]">collaborations</span>
        </p>
      </div>
      <div className="mt-4 space-y-2">
        <p className="text-[#00ccff]">$ cat experience.txt</p>
        <div className="pl-4 space-y-1">
          <p>→ 2+ years of professional development experience</p>
          <p>→ Specialized in React, TypeScript, Node.js</p>
          <p>→ Passionate about developer tools and mobile applications</p>
          <p>→ Love exploring new things</p>
        </div>
      </div>
    </div>
  ),

  projects: () => (
    <div className="space-y-4">
      <p className="text-[#00ccff]">$ ls -la ~/projects</p>
      <div className="space-y-4">
        {[
          {
            name: 'TrustTrack',
            description: 'Courier tracking for small businesses integrated with Trackmore',
            tech: ['React', 'TypeScript', 'MongoDB', 'Express','Redis','NginX'],
            status: 'active',
          },
          {
            name: 'Costly',
            description: 'Developer analytics dashboard for their API bills in real time',
            tech: ['React', 'PostgreSQL', 'TailwindCSS','Express','Redis','Docker'],
            status: 'active',
          },
          {
            name: 'Tic.io',
            description: 'Real-time Multiplayer tick-tac-toe',
            tech: ['React', 'TypeScript', 'Redis','Express','Nginx'],
            status: 'active',
          },
        ].map((project, index) => (
          <div key={index} className="pl-4 border-l-2 border-[#00ff88] space-y-1">
            <div className="flex items-center gap-3">
              <span className="text-[#00ff88]">drwxr-xr-x</span>
              <span className="text-[#e3ffe5]">{project.name}/</span>
              <span className={`text-xs px-2 py-0.5 rounded ${
                project.status === 'active' 
                  ? 'bg-[#00ff88] text-[#0d0d0d]' 
                  : 'bg-[#00ccff] text-[#0d0d0d]'
              }`}>
                {project.status}
              </span>
            </div>
            <p className="text-[#a0a0a0] text-sm pl-4">{project.description}</p>
            <div className="flex gap-2 pl-4 flex-wrap">
              {project.tech.map((tech, i) => (
                <span key={i} className="text-[#00ccff] text-xs">#{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="text-[#a0a0a0] text-sm mt-4">
        Run <span className="text-[#00ff88]">cd [project-name]</span> to view details
      </p>
    </div>
  ),

  skills: () => (
    <div className="space-y-4">
      <p className="text-[#00ccff]">$ cat /proc/skills</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <p className="text-[#00ff88]">// Frontend</p>
          <div className="pl-4 space-y-1">
            {['React','Next.js', 'TypeScript', 'Tailwind CSS', 'Motion','Figma'].map((skill, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[#00ff88]">▸</span>
                <span className="text-[#e3ffe5]">{skill}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-[#00ff88]">// Backend</p>
          <div className="pl-4 space-y-1">
            {['Node.js','Express',, 'PostgreSQL','MongoDB', 'Redis', 'Docker', 'kubernetes','GraphQL'].map((skill, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[#00ff88]">▸</span>
                <span className="text-[#e3ffe5]">{skill}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-[#00ff88]">// Tools & DevOps</p>
          <div className="pl-4 space-y-1">
            {['Git & GitHub Actions', 'AWS','Vercel', 'Linux' , 'Bash', 'Jest', 'Vite'].map((skill, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[#00ff88]">▸</span>
                <span className="text-[#e3ffe5]">{skill}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-[#00ff88]">// Currently Learning</p>
          <div className="pl-4 space-y-1">
            {['Go', 'System Design', 'AI/ML Integration'].map((skill, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[#00ccff]">○</span>
                <span className="text-[#a0a0a0]">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  ),

  contact: () => (
    <div className="space-y-3">
      <p className="text-[#00ccff]">$ cat contact.md</p>
      <div className="pl-4 border-l-2 border-[#00ff88] space-y-3">
        <div className="space-y-2">
          <p className="text-[#00ff88]">📧 Email</p>
          <p className="pl-4 text-[#e3ffe5]">chowdhurypratyush24@gmail.com</p>
        </div>
        <div className="space-y-2">
          <p className="text-[#00ff88]">💼 LinkedIn</p>
          <p className="pl-4 text-[#e3ffe5]">www.linkedin.com/in/pratyush-chowdhury-45768933b</p>
        </div>
        <div className="space-y-2">
          <p className="text-[#00ff88]">🐙 GitHub</p>
          <p className="pl-4 text-[#e3ffe5]">github.com/Pratyushcodes0000</p>
        </div>
        <div className="space-y-2">
          <p className="text-[#00ff88]">🐦 Twitter</p>
          <p className="pl-4 text-[#e3ffe5]">x.com/Pratyush18227</p>
        </div>
      </div>
      <p className="text-[#a0a0a0] text-sm mt-4">
        Feel free to reach out! I'm always open to interesting conversations and collaboration opportunities.
      </p>
    </div>
  ),

  social: () => (
    <div className="space-y-3">
      <p className="text-[#00ccff]">$ curl https://pratyush.dev/social</p>
      <div className="space-y-2 pl-4">
        {[
          { platform: 'GitHub', url: 'github.com/Pratyushcodes0000', icon: '⚡' },
          { platform: 'LinkedIn', url: 'www.linkedin.com/in/pratyush-chowdhury-45768933b', icon: '💼' },
          { platform: 'X', url: 'x.com/Pratyush18227', icon: '🐦' },
        ].map((social, index) => (
          <div key={index} className="flex items-center gap-3 hover:text-[#00ff88] transition-colors cursor-pointer">
            <span>{social.icon}</span>
            <span className="text-[#00ccff] min-w-[100px]">{social.platform}</span>
            <span className="text-[#a0a0a0]">→</span>
            <span className="text-[#e3ffe5]">{social.url}</span>
          </div>
        ))}
      </div>
    </div>
  ),

  resume: () => (
    <div className="space-y-3">
      <p className="text-[#00ccff]">$ downloading resume...</p>
      <div className="pl-4 space-y-2">
        <p className="text-[#00ff88]">✓ Resume downloaded successfully!</p>
        <p className="text-[#a0a0a0] text-sm">
          File: <span className="text-[#e3ffe5]">pratyush_resume_2024.pdf</span>
        </p>
        <p className="text-[#a0a0a0] text-sm">
          Size: <span className="text-[#e3ffe5]">247 KB</span>
        </p>
        <p className="text-[#a0a0a0] text-sm mt-3">
          (In a real implementation, this would trigger a download)
        </p>
      </div>
    </div>
  ),

  history: (commandHistory: string[]) => (
    <div className="space-y-2">
      <p className="text-[#00ccff]">$ history</p>
      <div className="pl-4 space-y-1">
        {commandHistory.length === 0 ? (
          <p className="text-[#a0a0a0]">No commands in history</p>
        ) : (
          commandHistory.map((cmd, index) => (
            <div key={index} className="flex gap-3">
              <span className="text-[#a0a0a0] min-w-[40px]">{index + 1}</span>
              <span className="text-[#e3ffe5]">{cmd}</span>
            </div>
          ))
        )}
      </div>
    </div>
  ),

  gui: () => (
    <div className="space-y-3">
      <p className="text-[#00ccff]">$ switching to GUI mode...</p>
      <div className="pl-4 space-y-2">
        <p className="text-[#a0a0a0]">
          GUI mode is not yet implemented. This portfolio showcases the power of CLI interfaces!
        </p>
        <p className="text-[#a0a0a0] text-sm">
          But hey, who needs a GUI when you have this awesome terminal? 😎
        </p>
      </div>
    </div>
  ),

  error: (command: string) => (
    <div className="space-y-2">
      <p className="text-[#ff4477]">
        zsh: command not found: {command}
      </p>
      <p className="text-[#a0a0a0] text-sm">
        Type <span className="text-[#00ff88]">'help'</span> to see available commands
      </p>
    </div>
  ),
};

export const availableCommands = [
  'help',
  'about',
  'projects',
  'skills',
  'contact',
  'social',
  'resume',
  'clear',
  'history',
  'gui',
];
