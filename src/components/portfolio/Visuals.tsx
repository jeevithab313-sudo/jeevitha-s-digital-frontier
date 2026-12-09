// Illustrated SVG visuals (no stock photos). Colors come from CSS tokens.
export function Avatar() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-label="Illustrated avatar of Jeevitha">
      <defs>
        <linearGradient id="av-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--secondary)" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="var(--muted)" stroke="url(#av-g)" strokeWidth="4" />
      <path d="M48 92c0-36 22-58 52-58s52 22 52 58v60H48z" fill="var(--foreground)" opacity=".85" />
      <circle cx="100" cy="98" r="34" fill="oklch(0.78 0.08 55)" />
      <path d="M64 92c4-28 20-40 36-40s34 10 38 36c-14-4-30-14-38-26-8 14-22 26-36 30z" fill="var(--foreground)" />
      <rect x="78" y="94" width="18" height="12" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
      <rect x="104" y="94" width="18" height="12" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
      <path d="M96 100h8" stroke="var(--primary)" strokeWidth="2.5" />
      <path d="M92 116q8 6 16 0" stroke="oklch(0.45 0.1 25)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M40 196c6-34 30-52 60-52s54 18 60 52z" fill="url(#av-g)" />
      <path d="M88 146l12 14 12-14" fill="none" stroke="var(--background)" strokeWidth="3" />
    </svg>
  );
}

export function IsoDesk() {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" aria-label="Isometric desk illustration">
      <defs>
        <linearGradient id="d-g" x1="0" x2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--secondary)" />
        </linearGradient>
      </defs>
      <polygon points="200,120 360,200 200,280 40,200" fill="var(--muted)" stroke="var(--border)" />
      <polygon points="40,200 200,280 200,292 40,212" fill="var(--secondary)" opacity=".5" />
      <polygon points="200,280 360,200 360,212 200,292" fill="var(--primary)" opacity=".5" />
      <polygon points="150,70 260,125 260,195 150,140" fill="var(--background)" stroke="url(#d-g)" strokeWidth="3" />
      <g stroke="var(--primary)" strokeWidth="3" strokeLinecap="round">
        <line x1="165" y1="95" x2="205" y2="115" />
        <line x1="165" y1="108" x2="230" y2="140" stroke="var(--secondary)" />
        <line x1="175" y1="121" x2="220" y2="144" />
        <line x1="165" y1="132" x2="200" y2="150" stroke="var(--secondary)" />
      </g>
      <polygon points="205,170 215,175 215,205 205,200" fill="var(--foreground)" opacity=".5" />
      <polygon points="130,195 210,235 245,218 165,178" fill="var(--foreground)" opacity=".25" />
      <g>
        <rect x="280" y="170" width="22" height="24" rx="4" fill="var(--secondary)" />
        <path d="M302 176q10 6 0 12" stroke="var(--secondary)" strokeWidth="3" fill="none" />
        <path d="M286 164q4-8 0-14M294 164q4-8 0-14" stroke="var(--muted-foreground)" strokeWidth="2" fill="none" />
      </g>
      <g>
        <path d="M95 190l-6-34h22l-6 34z" fill="var(--primary)" opacity=".8" />
        <path d="M100 156c-14-14-6-28 0-30 6 2 14 16 0 30z" fill="oklch(0.7 0.15 150)" />
      </g>
    </svg>
  );
}

export function DashboardMock({ variant }: { variant: "resolve" | "weather" }) {
  if (variant === "resolve") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-label="ResolveX dashboard mockup (placeholder)">
        <rect width="320" height="180" rx="12" fill="var(--background)" />
        <rect x="0" y="0" width="70" height="180" rx="12" fill="var(--muted)" />
        {[30, 55, 80, 105].map((y) => (
          <rect key={y} x="14" y={y} width="42" height="8" rx="4" fill="var(--muted-foreground)" opacity=".5" />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={84 + i * 76} y="16" width="68" height="40" rx="8" fill="var(--muted)" />
            <rect x={92 + i * 76} y="26" width="24" height="6" rx="3" fill="var(--muted-foreground)" />
            <rect x={92 + i * 76} y="38" width="36" height="10" rx="3" fill={i === 1 ? "var(--secondary)" : "var(--primary)"} />
          </g>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="84" y={68 + i * 26} width="220" height="20" rx="6" fill="var(--muted)" />
            <rect x="92" y={75 + i * 26} width="90" height="6" rx="3" fill="var(--muted-foreground)" opacity=".6" />
            <rect x="250" y={73 + i * 26} width="46" height="10" rx="5" fill={i % 2 ? "var(--secondary)" : "var(--primary)"} opacity=".8" />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-label="Weather nowcasting dashboard mockup (placeholder)">
      <rect width="320" height="180" rx="12" fill="var(--background)" />
      <rect x="12" y="12" width="180" height="156" rx="10" fill="var(--muted)" />
      <circle cx="102" cy="90" r="56" fill="var(--secondary)" opacity=".15" />
      <circle cx="102" cy="90" r="36" fill="var(--secondary)" opacity=".25" />
      <circle cx="102" cy="90" r="16" fill="var(--primary)" opacity=".7" />
      <path d="M30 60 Q70 40 110 70 T180 60" stroke="var(--primary)" strokeWidth="2" fill="none" opacity=".6" />
      <path d="M30 130 Q80 110 120 130 T180 120" stroke="var(--primary)" strokeWidth="2" fill="none" opacity=".6" />
      <rect x="204" y="12" width="104" height="70" rx="10" fill="var(--muted)" />
      <polyline points="214,66 232,50 250,58 268,34 286,44 300,26" fill="none" stroke="var(--primary)" strokeWidth="3" />
      <rect x="204" y="92" width="104" height="76" rx="10" fill="var(--muted)" />
      <rect x="214" y="104" width="54" height="8" rx="4" fill="var(--destructive)" />
      {[120, 134, 148].map((y) => (
        <rect key={y} x="214" y={y} width="84" height="6" rx="3" fill="var(--muted-foreground)" opacity=".5" />
      ))}
    </svg>
  );
}

export function Badge3D({ label, i }: { label: string; i: number }) {
  const id = `b-${i}`;
  return (
    <svg viewBox="0 0 100 110" className="h-20 w-20 drop-shadow-lg" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={i % 2 ? "var(--secondary)" : "var(--primary)"} />
          <stop offset="1" stopColor={i % 2 ? "var(--primary)" : "var(--secondary)"} />
        </linearGradient>
      </defs>
      <polygon points="50,8 90,30 90,74 50,96 10,74 10,30" fill="var(--background)" opacity=".5" transform="translate(0,8)" />
      <polygon points="50,4 90,26 90,70 50,92 10,70 10,26" fill={`url(#${id})`} />
      <polygon points="50,16 80,32 80,64 50,80 20,64 20,32" fill="var(--background)" opacity=".85" />
      <text x="50" y="54" textAnchor="middle" fontSize="16" fontWeight="700" fill={i % 2 ? "var(--secondary)" : "var(--primary)"} fontFamily="var(--font-mono)">
        {label}
      </text>
    </svg>
  );
}
