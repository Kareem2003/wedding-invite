// Small library of bespoke line-art ornaments so the page doesn't
// depend on any external photography — everything is drawn in the
// wine / gold palette to match the rest of the design.

export function RoseSprig({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 110 C 60 95, 90 70, 110 40" stroke="var(--gold)" strokeWidth="1.4" opacity="0.7" />
      <path d="M110 40 C 130 70, 160 95, 210 110" stroke="var(--gold)" strokeWidth="1.4" opacity="0.7" />
      {[[46, 92, 15], [95, 55, 20], [135, 58, 19], [175, 90, 15]].map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <circle r={r} fill="var(--wine-soft)" opacity="0.9" />
          <circle r={r * 0.6} fill="var(--wine)" />
          <circle r={r * 0.25} fill="var(--gold-soft)" />
        </g>
      ))}
      <path d="M110 40 C 100 20, 108 4, 110 -2" stroke="var(--gold)" strokeWidth="1.4" opacity="0.7" transform="translate(0 10)" />
    </svg>
  );
}

export function ArchOrnament({ className }) {
  return (
    <svg className={className} viewBox="0 0 400 460" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M20 460 V180 C20 80 100 20 200 20 C300 20 380 80 380 180 V460"
        stroke="var(--gold-soft)"
        strokeWidth="1.5"
        opacity="0.55"
      />
      <path
        d="M45 460 V185 C45 95 115 45 200 45 C285 45 355 95 355 185 V460"
        stroke="var(--gold-soft)"
        strokeWidth="1"
        opacity="0.35"
      />
      {/* two doves */}
      <g opacity="0.85" fill="var(--cream-soft)">
        <path d="M150 120 C160 112 175 112 182 120 C186 114 196 112 200 118 C196 122 190 124 184 122 C186 128 180 134 172 132 C168 138 158 138 154 132 C146 132 142 124 150 120 Z" />
      </g>
      <g opacity="0.85" fill="var(--cream-soft)" transform="translate(220 0)">
        <path d="M0 118 C10 110 25 110 32 118 C36 112 46 110 50 116 C46 120 40 122 34 120 C36 126 30 132 22 130 C18 136 8 136 4 130 C-4 130 -8 122 0 118 Z" />
      </g>
    </svg>
  );
}

export function FrameOrnament({ className }) {
  return (
    <svg className={className} viewBox="0 0 260 320" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="14" y="14" width="232" height="292" rx="2" fill="var(--wine-soft)" opacity="0.35" />
      <rect x="14" y="14" width="232" height="292" rx="2" stroke="var(--gold)" strokeWidth="3" fill="none" />
      <rect x="24" y="24" width="212" height="272" rx="1" stroke="var(--gold-soft)" strokeWidth="1" fill="none" />
      {[[14, 14], [246, 14], [14, 306], [246, 306]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5" fill="var(--gold)" />
      ))}
    </svg>
  );
}

export function WaxSeal({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="var(--wine)" />
      <circle cx="60" cy="60" r="52" fill="url(#sealShine)" opacity="0.5" />
      <defs>
        <radialGradient id="sealShine" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M60 34 C64 44 72 46 80 44 C74 50 74 58 80 64 C72 62 64 66 62 76 C60 66 52 62 44 64 C50 58 50 50 44 44 C52 46 60 44 60 34 Z"
        fill="var(--gold-soft)"
        opacity="0.9"
        transform="translate(-2, 5)"
      />
      <circle cx="60" cy="60" r="52" stroke="var(--gold)" strokeWidth="1.5" fill="none" opacity="0.6" />
    </svg>
  );
}

export function CornerFlourish({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4 4 C 40 4, 76 4, 76 40" stroke="var(--gold)" strokeWidth="1.2" opacity="0.7" />
      <path d="M4 4 C 4 30, 4 56, 22 76" stroke="var(--gold)" strokeWidth="1.2" opacity="0.5" />
      <circle cx="4" cy="4" r="3" fill="var(--gold)" />
    </svg>
  );
}
