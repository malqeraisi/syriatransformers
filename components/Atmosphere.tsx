const particles = Array.from({ length: 30 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: `${(index % 8) * 0.35}s`,
  size: 2 + (index % 3),
}));

export function Atmosphere() {
  return (
    <div className="pointer-events-none absolute inset-0 opacity-50 sm:opacity-100" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={`${particle.left}-${particle.top}`}
          className="absolute animate-drift rounded-full bg-green/40 motion-reduce:animate-none"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
          }}
        />
      ))}
      <span className="absolute start-[8%] top-[22%] h-16 w-16 rotate-12 border border-green/20 motion-reduce:animate-none sm:h-24 sm:w-24" />
      <span className="absolute end-[12%] top-[30%] h-10 w-10 rotate-45 border border-green/25 motion-reduce:animate-none sm:h-16 sm:w-16" />
      <span className="absolute bottom-[18%] start-[18%] h-8 w-8 rounded-full border border-green/20" />
      <div className="absolute -start-6 top-[18%] h-56 w-40 animate-floaty text-green opacity-10 motion-reduce:animate-none sm:h-72 sm:w-52">
        <RobotArt id="robot-left" />
      </div>
      <div className="absolute -end-10 top-[24%] hidden h-80 w-56 animate-drift opacity-5 motion-reduce:animate-none lg:block">
        <RobotArt id="robot-right" />
      </div>
    </div>
  );
}

function RobotArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#007A3D" />
          <stop offset="100%" stopColor="#CE1126" />
        </linearGradient>
      </defs>
      <path d="M46 58 L100 24 L154 58 L146 128 L100 150 L54 128 Z" stroke={`url(#${id})`} strokeWidth="2" fill={`url(#${id})`} fillOpacity="0.35" />
      <path d="M78 150 H122 V214 H78 Z" stroke={`url(#${id})`} strokeWidth="2" fill={`url(#${id})`} fillOpacity="0.2" />
      <path d="M70 78 H92 M108 78 H130 M86 104 H114" stroke={`url(#${id})`} strokeWidth="2" />
    </svg>
  );
}
