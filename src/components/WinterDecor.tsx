interface StarProps {
  className?: string;
}

export function AnimeStar({ className = 'w-4 h-4' }: StarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z" />
    </svg>
  );
}

export function HollySprig({ className = 'w-14 h-9' }: StarProps) {
  return (
    <svg viewBox="0 0 80 48" fill="none" aria-hidden="true" className={className}>
      {/* Left leaf */}
      <path
        d="M36 28C28 21 16 18 6 24C12 28 11 35 16 39C24 38 30 34 36 28Z"
        fill="#1F5B42"
        stroke="#0F3525"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M32 28L12 29" stroke="#539375" strokeWidth="1" strokeLinecap="round" />
      {/* Right leaf */}
      <path
        d="M44 28C52 21 64 18 74 24C68 28 69 35 64 39C56 38 50 34 44 28Z"
        fill="#276C4F"
        stroke="#0F3525"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M48 28L68 29" stroke="#62A88A" strokeWidth="1" strokeLinecap="round" />
      {/* Berries */}
      <circle cx="40" cy="24" r="5" fill="#C92436" stroke="#74101C" strokeWidth="1.2" />
      <circle cx="35.5" cy="30" r="4.5" fill="#B51F30" stroke="#74101C" strokeWidth="1.2" />
      <circle cx="44.5" cy="30" r="4.5" fill="#D93647" stroke="#74101C" strokeWidth="1.2" />
      {/* Tiny highlights */}
      <circle cx="38.5" cy="22.3" r="1.4" fill="#FFD1D6" />
      <circle cx="34.2" cy="28.5" r="1.1" fill="#FFD1D6" />
      <circle cx="43.2" cy="28.5" r="1.1" fill="#FFD1D6" />
    </svg>
  );
}

const BULB_COLORS = ['#f5d896', '#e04f5f', '#7fd4ae', '#f7b267', '#fbf5ea'];

export function WinterStringLights() {
  const bulbs = Array.from({ length: 14 }, (_, i) => i);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-20 h-14 overflow-hidden select-none"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0 10 Q 180 44, 360 12 T 720 14 T 1080 12 T 1440 16"
          fill="none"
          stroke="rgba(228, 182, 96, 0.35)"
          strokeWidth="1.5"
        />
        {bulbs.map((i) => {
          const x = 48 + i * 103;
          const phase = ((i % 4) / 4) * Math.PI;
          const y = 16 + Math.sin((x / 360) * Math.PI) * 14;
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <g key={i} className="animate-bulb" style={{ animationDelay: `${i * 0.22}s` }}>
              <rect x={x - 2.5} y={y - 3} width="5" height="5" rx="1" fill="#2d3b38" />
              <circle cx={x} cy={y + 6} r="10" fill={color} opacity="0.18" />
              <circle cx={x} cy={y + 6} r="4" fill={color} opacity={0.92 + Math.sin(phase) * 0.08} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SkySparkles() {
  const positions = [
    { top: '12%', left: '7%', size: 'w-5 h-5', delay: '0s' },
    { top: '20%', left: '91%', size: 'w-6 h-6', delay: '0.8s' },
    { top: '34%', left: '14%', size: 'w-3.5 h-3.5', delay: '1.5s' },
    { top: '48%', left: '88%', size: 'w-4 h-4', delay: '2.1s' },
    { top: '72%', left: '6%', size: 'w-5 h-5', delay: '1.1s' },
    { top: '78%', left: '93%', size: 'w-4 h-4', delay: '0.4s' },
    { top: '14%', left: '49%', size: 'w-3.5 h-3.5', delay: '1.9s' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {positions.map((pos, idx) => (
        <div
          key={idx}
          className="animate-star-twinkle absolute text-[#f5d896]/70"
          style={{
            top: pos.top,
            left: pos.left,
            animationDelay: pos.delay,
          }}
        >
          <AnimeStar className={pos.size} />
        </div>
      ))}
    </div>
  );
}
