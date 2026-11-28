// Original animated illustrations, shown until real photographs are supplied.
const Lamp = ({ x, y }) => (
  <g className="swing" style={{ transformOrigin: `${x}px 0px` }}>
    <path d={`M${x} 0V${y}`} stroke="#fff" strokeWidth="5" />
    <path className="glowpulse" d={`M${x - 55} ${y + 75}L${x - 260} ${y + 460}H${x + 260}L${x + 55} ${y + 75}Z`} fill="url(#beam)" />
    <rect x={x - 18} y={y - 8} width="36" height="22" rx="6" fill="#e66f00" />
    <path d={`M${x - 70} ${y + 75}a70 66 0 0 1 140 0Z`} fill="#ff8a00" />
    <ellipse cx={x} cy={y + 78} rx="26" ry="14" fill="#ffe7b0" />
  </g>
);

const Plant = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="sway">
      <path d="M0 0C-5-60 5-120 0-190" stroke="#4f7d3a" strokeWidth="7" fill="none" />
      {[[-3, -60, -50], [3, -80, 45], [-2, -115, -42], [2, -140, 38], [0, -185, -8]].map(([lx, ly, r], i) => (
        <path key={i} transform={`translate(${lx} ${ly}) rotate(${r})`} d="M0 0C-34-22-30-68 0-88C30-68 34-22 0 0Z" fill={i % 2 ? "#6a9b45" : "#4f7d3a"} />
      ))}
    </g>
    <path d="M-48-8H48L36 82H-36Z" fill="#f3f5f7" /><rect x="-54" y="-18" width="108" height="18" rx="6" fill="#fff" />
  </g>
);

const Bed = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="0" y="0" width="420" height="200" rx="26" fill="#8a5a34" /><rect x="22" y="22" width="376" height="150" rx="14" fill="#6d4526" />
    <g className="breathe"><rect x="46" y="76" width="150" height="76" rx="30" fill="#fff" /><rect x="218" y="76" width="150" height="76" rx="30" fill="#f1f3f6" /></g>
    <rect x="-18" y="140" width="456" height="80" rx="22" fill="#fff" />
    <path d="M-18 178Q80 158 190 176T438 166V250Q438 270 418 270H2Q-18 270-18 250Z" fill="#ff8a00" />
    <path d="M250 170h70v100h-70z" fill="#ffa534" />
    <rect x="0" y="268" width="18" height="38" fill="#6d4526" /><rect x="402" y="268" width="18" height="38" fill="#6d4526" />
  </g>
);

const Defs = () => (
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0a2037" /><stop offset="1" stopColor="#1d456b" /></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd58a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd58a" stopOpacity="0" /></linearGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c5d8c" /><stop offset="1" stopColor="#f2a561" /></linearGradient>
  </defs>
);

function Window() {
  return (
    <g>
      <path d="M800 640V330a150 150 0 0 1 300 0V640Z" fill="url(#dusk)" />
      {[[815, 500, 55], [875, 440, 70], [950, 530, 50], [1005, 470, 80]].map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={640 - y} fill="#12304f" />)}
      {[[830, 530], [892, 470], [915, 520], [965, 560], [1025, 500], [1055, 550], [892, 575], [840, 590]].map(([x, y], i) => <rect key={i} x={x} y={y} width="11" height="15" fill="#ffd58a" className="twinkle" style={{ animationDelay: `${i * 0.45}s` }} />)}
      <path d="M800 640V330a150 150 0 0 1 300 0V640ZM950 180V640M800 400H1100" stroke="#fff" strokeWidth="9" fill="none" />
    </g>
  );
}

export function HeroScene({ viewBox = "0 0 1600 900", className }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label="Illustration of a furnished bedroom with a lamp, window and plant">
      <Defs /><rect width="1600" height="900" fill="url(#wall)" /><rect y="760" width="1600" height="140" fill="#07172a" />
      <Window />
      <Lamp x={1270} y={250} />
      <Bed x={1055} y={470} />
      <Plant x={1535} y={678} s={1.2} />
      <g transform="translate(930 690)">
        <rect x="-55" width="150" height="14" rx="5" fill="#8a5a34" /><path d="M-40 14v62M80 14v62" stroke="#8a5a34" strokeWidth="10" />
        <rect x="30" y="-34" width="34" height="34" rx="6" fill="#fff" />
        <path className="steam" d="M40-44c-12-16 12-22 0-40M55-44c-12-16 12-22 0-40" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="-40" y="-14" width="52" height="14" fill="#ff8a00" /><rect x="-34" y="-26" width="44" height="12" fill="#f3f5f7" />
      </g>
    </svg>
  );
}

function Art({ kind, beds }) {
  if (kind === "dining") return (
    <g>
      <Lamp x={200} y={45} />
      <rect x="85" y="210" width="230" height="16" rx="6" fill="#8a5a34" /><path d="M110 226v70M290 226v70" stroke="#8a5a34" strokeWidth="12" />
      {[45, 355].map((x) => <path key={x} d={`M${x} 160v136M${x} 240h${x < 200 ? 45 : -45}v56`} stroke="#f3f5f7" strokeWidth="11" fill="none" />)}
      {[140, 260].map((x) => <g key={x}><ellipse cx={x} cy="207" rx="32" ry="7" fill="#fff" /><path className="steam" d={`M${x} 195c-10-14 10-20 0-36`} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>)}
    </g>
  );
  if (kind === "food") return (
    <g transform="translate(200 165)">
      <circle r="105" fill="#d9dee5" /><circle r="90" fill="#f3f5f7" />
      {[[-40, -35, "#ff8a00"], [30, -45, "#4f7d3a"], [48, 18, "#e3b23c"]].map(([x, y, c]) => <circle key={c} cx={x} cy={y} r="27" fill={c} />)}
      <path d="M-65 40q35-45 70 0z" fill="#fff" />
      <path className="steam" d="M-40-5c-14-18 14-26 0-46M-15-5c-14-18 14-26 0-46" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
  if (kind === "water") return (
    <g>
      {[0, 1, 2].map((i) => <path key={i} className="wave" style={{ animationDelay: `${i * -1.6}s` }} d={`M-200 ${215 + i * 28}q50-26 100 0t100 0t100 0t100 0t100 0t100 0t100 0t100 0V320H-200Z`} fill={["#2c6e9f", "#245a86", "#1c486d"][i]} />)}
      <g className="bob"><path d="M200 55C240 110 262 140 262 170a62 62 0 0 1-124 0c0-30 22-60 62-115Z" fill="#8fd0f4" /><circle cx="178" cy="165" r="12" fill="#fff" opacity=".8" /></g>
    </g>
  );
  if (kind === "building") return (
    <g>
      <rect x="100" y="70" width="200" height="230" fill="#f3f5f7" /><rect x="90" y="58" width="220" height="16" fill="#ff8a00" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={120 + (i % 4) * 45} y={95 + Math.floor(i / 4) * 52} width="26" height="32" fill="#2c5d8c" className="twinkle" style={{ animationDelay: `${i * 0.3}s` }} />)}
      <path d="M180 300v-48a20 20 0 0 1 40 0v48Z" fill="#0a2037" /><Plant x={55} y={270} s={0.55} /><Plant x={345} y={270} s={0.55} />
    </g>
  );
  // Room: one bed per resident.
  const spots = { 1: [[100, 135, 0.48]], 2: [[25, 150, 0.36], [225, 150, 0.36]], 3: [[10, 170, 0.27], [143, 170, 0.27], [276, 170, 0.27]], 4: [[45, 105, 0.3], [230, 105, 0.3], [45, 205, 0.3], [230, 205, 0.3]] }[beds];
  return <g><Lamp x={200} y={34} />{spots.map(([x, y, s]) => <Bed key={`${x}-${y}`} x={x} y={y} s={s} />)}{beds < 3 && <Plant x={370} y={255} s={0.45} />}</g>;
}

export function Scene({ label, className, compact = false }) {
  const l = label.toLowerCase();
  const kind = /dining/.test(l) ? "dining" : /meal|kitchen/.test(l) ? "food" : /water|filtration/.test(l) ? "water" : /building|property/.test(l) ? "building" : "room";
  const beds = l.includes("double") ? 2 : l.includes("triple") ? 3 : l.includes("four") ? 4 : 1;
  return (
    <div role="img" aria-label={`Illustration. Photo to come: ${label}`} className={`relative overflow-hidden bg-navy ${className}`}>
      <svg viewBox="0 0 400 300" preserveAspectRatio={`xMidYMid ${kind === "food" || kind === "dining" ? "meet" : "slice"}`} className="absolute inset-0 size-full" aria-hidden="true"><Defs /><rect x="-400" y="-600" width="1200" height="1500" fill="url(#wall)" /><Art kind={kind} beds={beds} /></svg>
      {!compact && <span className="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[11px] text-white">Illustration · photo coming soon</span>}
    </div>
  );
}