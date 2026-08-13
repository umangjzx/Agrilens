import Icon from '../ui/Icon';

export default function HeroScene() {
  return (
    <div className="hero-scene">
      <svg viewBox="0 0 560 480" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="groundGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#14532D" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="farm-ray" opacity="0.5" transform="translate(90,90)">
          <g stroke="#F2B705" strokeWidth="2" strokeLinecap="round">
            <line x1="0" y1="-46" x2="0" y2="-34" /><line x1="0" y1="46" x2="0" y2="34" />
            <line x1="-46" y1="0" x2="-34" y2="0" /><line x1="46" y1="0" x2="34" y2="0" />
            <line x1="-32" y1="-32" x2="-24" y2="-24" /><line x1="32" y1="32" x2="24" y2="24" />
            <line x1="-32" y1="32" x2="-24" y2="24" /><line x1="32" y1="-32" x2="24" y2="-24" />
          </g>
        </g>
        <circle className="farm-sun" cx="90" cy="90" r="26" fill="#F2B705" />

        <g className="farm-sat" transform="translate(460,70)">
          <rect x="-8" y="-8" width="16" height="16" rx="3" fill="#111827" opacity="0.7" />
          <rect x="-26" y="-4" width="16" height="8" rx="1.5" fill="#38BDF8" opacity="0.8" />
          <rect x="10" y="-4" width="16" height="8" rx="1.5" fill="#38BDF8" opacity="0.8" />
          <line x1="0" y1="8" x2="14" y2="30" stroke="#16A34A" strokeWidth="1.5" strokeDasharray="2 3" />
        </g>

        <path d="M0,380 C120,355 180,370 280,365 C380,360 440,375 560,358 L560,480 L0,480 Z" fill="url(#groundGrad)" />

        {[70, 130, 190, 250, 310, 370].map((x, i) => (
          <g key={x} className="farm-crop-row" style={{ animationDelay: `${i * 0.25}s` }} transform={`translate(${x},${378 - (i % 3) * 6})`}>
            <line x1="0" y1="0" x2="0" y2="-38" stroke="#14532D" strokeWidth="3" />
            <path d="M0,-38 C-14,-46 -18,-58 -10,-68 C-2,-58 0,-47 0,-38Z" fill={i % 2 ? '#22C55E' : '#16A34A'} />
            <path d="M0,-30 C14,-38 18,-50 10,-60 C2,-50 0,-39 0,-30Z" fill={i % 2 ? '#16A34A' : '#22C55E'} />
          </g>
        ))}

        <g transform="translate(160,404)">
          <circle className="farm-pulse-ring" r="6" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <circle r="5" fill="#38BDF8" />
        </g>
        <g transform="translate(340,408)">
          <circle className="farm-pulse-ring" r="6" fill="none" stroke="#16A34A" strokeWidth="2" style={{ animationDelay: '1s' }} />
          <circle r="5" fill="#16A34A" />
        </g>

        <polygon points="255,145 300,145 330,290 225,290" fill="url(#beamGrad)" />

        <g className="farm-drone" transform="translate(280,120)">
          <line x1="-34" y1="-14" x2="34" y2="-14" stroke="#111827" strokeWidth="3" opacity="0.5" />
          <line x1="-34" y1="14" x2="34" y2="14" stroke="#111827" strokeWidth="3" opacity="0.5" />
          <rect x="-16" y="-8" width="32" height="16" rx="5" fill="#111827" />
          <circle className="farm-prop" cx="-34" cy="-14" r="10" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <circle className="farm-prop" cx="34" cy="-14" r="10" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <circle className="farm-prop" cx="-34" cy="14" r="10" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <circle className="farm-prop" cx="34" cy="14" r="10" fill="none" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="0" cy="0" r="3" fill="#38BDF8" />
        </g>

        <g className="farm-phone" transform="translate(430,300)">
          <rect x="-46" y="-70" width="92" height="150" rx="18" fill="#111827" opacity="0.92" />
          <rect x="-38" y="-58" width="76" height="126" rx="10" fill="#0B1410" />
          <text x="0" y="-38" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontSize="9" fill="#22C55E" fontWeight="700">AgriLens AI</text>
          <rect x="-30" y="-26" width="60" height="5" rx="2.5" fill="#22C55E" opacity="0.85" />
          <rect x="-30" y="-14" width="40" height="5" rx="2.5" fill="#38BDF8" opacity="0.7" />
          <g transform="translate(-30,10)">
            {[0, 11, 22, 33, 44].map((x, i) => (
              <rect key={x} className="farm-bar" x={x} y={-[30, 22, 34, 18, 26][i]} width="7" height={[30, 22, 34, 18, 26][i]} rx="2" fill={i % 2 ? '#38BDF8' : '#22C55E'} style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </g>
          <rect x="-30" y="42" width="60" height="14" rx="7" fill="#16A34A" />
          <text x="0" y="52" textAnchor="middle" fontFamily="Poppins, sans-serif" fontSize="7" fill="white" fontWeight="600">SCAN CROP</text>
        </g>
      </svg>

      <div className="float-card" style={{ top: '6%', left: '5%' }}><Icon name="crop" size={16} />Crop Health 94%</div>
      <div className="float-card" style={{ top: '8%', right: '5%' }}><Icon name="weather" size={16} />Sunny 29°C</div>
      <div className="float-card" style={{ bottom: '10%', left: '6%' }}><Icon name="disease" size={16} />Drone Scan Active</div>
    </div>
  );
}
