
/* ===== icons.jsx ===== */
// Lucide-style line icons, stroke 1.5, currentColor
const Ico = ({ d, size=16, fill='none', style, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0, ...style}} {...rest}>
    {d}
  </svg>
);

const ArrowLeft = (p) => <Ico {...p} d={<React.Fragment><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></React.Fragment>}/>;
const Download = (p) => <Ico {...p} d={<React.Fragment><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></React.Fragment>}/>;
const FileText = (p) => <Ico {...p} d={<React.Fragment><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></React.Fragment>}/>;
const Target = (p) => <Ico {...p} d={<React.Fragment><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></React.Fragment>}/>;
const DollarSign = (p) => <Ico {...p} d={<React.Fragment><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></React.Fragment>}/>;
const ClipboardCheck = (p) => <Ico {...p} d={<React.Fragment><path d="M9 2h6a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v0a2 2 0 0 1 2-2z"/><path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><path d="M9 14l2 2 4-4"/></React.Fragment>}/>;
const Home = (p) => <Ico {...p} d={<React.Fragment><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></React.Fragment>}/>;
const Building = (p) => <Ico {...p} d={<React.Fragment><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></React.Fragment>}/>;
const ImageIcon = (p) => <Ico {...p} d={<React.Fragment><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></React.Fragment>}/>;
const AlertCircle = (p) => <Ico {...p} d={<React.Fragment><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></React.Fragment>}/>;
const Info = (p) => <Ico {...p} d={<React.Fragment><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></React.Fragment>}/>;
const Sparkles = (p) => <Ico {...p} d={<React.Fragment><path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z"/><path d="M19 3v4M17 5h4M5 17v2M4 18h2"/></React.Fragment>}/>;
const Layers = (p) => <Ico {...p} d={<React.Fragment><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></React.Fragment>}/>;
const MapIcon = (p) => <Ico {...p} d={<React.Fragment><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></React.Fragment>}/>;
const Compass = (p) => <Ico {...p} d={<React.Fragment><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></React.Fragment>}/>;
const School = (p) => <Ico {...p} d={<React.Fragment><path d="M14 22v-4a2 2 0 0 0-4 0v4"/><path d="M18 10v10h-3v-4a3 3 0 0 0-6 0v4H6V10"/><path d="M3 10l9-7 9 7"/></React.Fragment>}/>;
const Car = (p) => <Ico {...p} d={<React.Fragment><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></React.Fragment>}/>;
const Store = (p) => <Ico {...p} d={<React.Fragment><path d="M3 9l1.5-5h15L21 9"/><path d="M5 9v11h14V9"/><path d="M9 22V12h6v10"/></React.Fragment>}/>;
const Zap = (p) => <Ico {...p} d={<React.Fragment><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></React.Fragment>}/>;
const Landmark = (p) => <Ico {...p} d={<React.Fragment><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></React.Fragment>}/>;
const Droplets = (p) => <Ico {...p} d={<React.Fragment><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.32 0z"/></React.Fragment>}/>;
const Flame = (p) => <Ico {...p} d={<React.Fragment><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></React.Fragment>}/>;
const Navigation = (p) => <Ico {...p} d={<React.Fragment><polygon points="3 11 22 2 13 21 11 13 3 11"/></React.Fragment>}/>;
const User = (p) => <Ico {...p} d={<React.Fragment><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></React.Fragment>}/>;
const Shield = (p) => <Ico {...p} d={<React.Fragment><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></React.Fragment>}/>;
const Maximize = (p) => <Ico {...p} d={<React.Fragment><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></React.Fragment>}/>;
const MapPin = (p) => <Ico {...p} d={<React.Fragment><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></React.Fragment>}/>;
const Plus = (p) => <Ico {...p} d={<React.Fragment><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></React.Fragment>}/>;
const X = (p) => <Ico {...p} d={<React.Fragment><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></React.Fragment>}/>;
const Trophy = (p) => <Ico {...p} d={<React.Fragment><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></React.Fragment>}/>;

Object.assign(window, {
  Ico, ArrowLeft, Download, FileText, Target, DollarSign, ClipboardCheck,
  Home, Building, ImageIcon, AlertCircle, Info, Sparkles, Layers, MapIcon, Compass,
  School, Car, Store, Zap, Landmark, Droplets, Flame, Navigation, User, Shield,
  Maximize, MapPin, Plus, X, Trophy,
});


/* ===== primitives.jsx ===== */
// ---------- Propia Primitives ----------
const { useState, useEffect, useRef, useMemo } = React;

const T = {
  bg: '#FAFAF9', surface: '#FFFFFF', line: '#E7E5E4', line2: '#D6D3D1',
  text: '#1C1917', sec: '#78716C', muted: '#A8A29E',
  indigo: '#625FFF', indigoD: '#4C3AED', indigo50: '#EEF2FF', indigo100: '#E0E7FF',
  orange: '#D97757', orange50: '#FFF7ED', orange200: '#FED7AA',
  green: '#22863A', greenD: '#15803D', greenBg: '#DCFCE7', greenL: '#86EFAC',
  blue: '#2563EB', blueL: '#60A5FA',
  red: '#D91A45', redBg: '#FEE2E2',
  stone100: '#F5F5F4', stone50: '#FAFAF9',
  fontSans: '"Geist", ui-sans-serif, system-ui, sans-serif',
  fontMono: '"Geist Mono", ui-monospace, monospace',
  fontCooper: '"cooperLtBT", Georgia, serif',
  fontData: '"Datatype", ui-monospace, monospace',
};

// ----- Button -----
const Button = ({ variant='primary', size='md', children, iconL, iconR, fullWidth, ...rest }) => {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const base = {
    display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8,
    fontFamily: T.fontMono, fontWeight:600, textTransform:'uppercase', letterSpacing:'.02em',
    border:'1px solid transparent', cursor:'pointer', transition:'all 75ms ease-in',
    width: fullWidth ? '100%' : 'auto', whiteSpace:'nowrap',
    transform: pressed ? 'scale(.97)' : 'scale(1)',
  };
  const sizes = {
    sm: { fontSize:12, height:32, padding:'0 14px', borderRadius:8 },
    md: { fontSize:12, height:38, padding:'0 16px', borderRadius:10 },
    lg: { fontSize:13, height:44, padding:'0 22px', borderRadius:12 },
  };
  const variants = {
    primary: {
      background: hover ? T.indigoD : T.indigo, color:'#FAFAF9',
      border:`2px solid ${T.indigoD}`,
    },
    secondary: {
      background:'white', color: T.indigo,
      border:`1.5px solid ${T.indigo}`,
      ...(hover ? {background:T.indigo50} : {}),
    },
    ghost: {
      background: hover ? T.stone100 : 'transparent', color: T.text,
      border: `1px solid ${T.line}`,
    },
    icon: {
      background: hover ? T.stone100 : 'white',
      color: T.text, border:`1px solid ${T.line}`,
      width:38, padding:0, borderRadius:10,
    },
  };
  return (
    <button {...rest}
      onMouseEnter={()=>setHover(true)} onMouseLeave={()=>{setHover(false);setPressed(false);}}
      onMouseDown={()=>setPressed(true)} onMouseUp={()=>setPressed(false)}
      style={{...base, ...sizes[size], ...variants[variant], ...(rest.style||{})}}>
      {iconL}{children}{iconR}
    </button>
  );
};

// Filter chip (rounded pill with icon + label)
const FilterChip = ({ icon, children, onRemove }) => (
  <span style={{
    display:'inline-flex', alignItems:'center', gap:8,
    padding:'7px 12px 7px 10px', borderRadius:999,
    background:'white', border:`1px solid ${T.line}`,
    fontFamily:T.fontSans, fontSize:13, color:T.text, fontWeight:500,
  }}>
    <span style={{color:T.sec, display:'flex'}}>{icon}</span>
    <span>{children}</span>
    {onRemove && (
      <button onClick={onRemove} aria-label="Remove" style={{
        background:'none', border:'none', padding:0, marginLeft:2, cursor:'pointer',
        color: T.muted, display:'flex',
      }}><X size={12}/></button>
    )}
  </span>
);

// Tabs
const Tabs = ({ tabs, value, onChange }) => (
  <div style={{
    display:'grid', gridTemplateColumns:`repeat(${tabs.length}, 1fr)`,
    background: T.stone100, border:`1px solid ${T.line}`,
    borderRadius: 14, padding: 4, gap: 4,
  }}>
    {tabs.map(t => {
      const active = t.id === value;
      return (
        <button key={t.id} onClick={()=>onChange(t.id)}
          style={{
            padding: '11px 16px', borderRadius: 10, border:'none', cursor:'pointer',
            background: active ? T.indigo : 'transparent',
            color: active ? 'white' : T.text,
            fontFamily: T.fontSans, fontSize: 14, fontWeight: active ? 600 : 500,
            transition:'all 150ms ease',
            boxShadow: active ? '0 1px 2px rgba(76,58,237,.3)' : 'none',
          }}>
          {t.label}
        </button>
      );
    })}
  </div>
);

// Info tooltip (i) chip
const InfoDot = ({ title }) => (
  <span title={title} style={{
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    width:14, height:14, borderRadius:999, background: T.stone100,
    color: T.muted, cursor:'help', marginLeft:6,
  }}><Info size={10}/></span>
);

// Pill badge (used for types, "AI Analysis")
const Pill = ({ variant='default', icon, children }) => {
  const styles = {
    default: { background:'white', color: T.sec, border:`1px solid ${T.line}` },
    indigo:  { background: T.indigo50, color: T.indigoD, border:`1px solid ${T.indigo100}` },
    dark:    { background: T.text, color: 'white', border:'none' },
    trophy:  { background:'#FEF3C7', color:'#B45309', border:'1px solid #FDE68A' },
    green:   { background: T.greenBg, color: T.greenD, border:'1px solid #BBF7D0' },
    orange:  { background: T.orange50, color: T.orange, border:`1px solid ${T.orange200}` },
  };
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:6,
      padding:'4px 9px', borderRadius: 999,
      fontFamily: T.fontMono, fontSize:10, fontWeight:600,
      textTransform:'uppercase', letterSpacing:'.04em',
      ...styles[variant],
    }}>
      {icon && <span style={{display:'flex'}}>{icon}</span>}
      {children}
    </span>
  );
};

// Solid brand badges — green (yes) uses badge-green tokens, red (no) uses badge-red tokens.
// 2px darker border is the Propia signature.
const CheckBadge = () => (
  <span style={{
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    width:34, height:34, borderRadius:999,
    background: '#ABE435', border: `2px solid #6FA417`,
  }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1C1917" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4 4L19 7"/>
    </svg>
  </span>
);
const CrossBadge = () => (
  <span style={{
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    width:34, height:34, borderRadius:999,
    background: '#F16E81', border: `2px solid #D91A45`,
  }}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 7l10 10M17 7L7 17"/>
    </svg>
  </span>
);

// Progress bar (green fill)
const ProgressBar = ({ value=0, max=100, color='#6FA417' }) => (
  <div style={{display:'flex', alignItems:'center', gap:10, width:'100%'}}>
    <div style={{
      flex:1, height:8, background:T.stone100, overflow:'hidden',
      border:`1px solid ${T.line}`,
    }}>
      <div style={{
        height:'100%', width:`${Math.min(100, (value/max)*100)}%`,
        background: color, transition:'width 400ms ease',
      }}/>
    </div>
    <span style={{
      fontFamily:T.fontData, fontSize:13, fontWeight:600, color:T.text,
      fontVariantNumeric:'tabular-nums', minWidth:38, textAlign:'right',
    }}>{value}%</span>
  </div>
);

// Donut chart (4 segments)
const Donut = ({ segments=[], centerLabel, centerSub, size=140 }) => {
  const stroke = 18;
  const radius = (size - stroke) / 2;
  const C = 2 * Math.PI * radius;
  const total = segments.reduce((a,b)=>a+b.value, 0);
  let offset = 0;
  return (
    <div style={{position:'relative', width:size, height:size}}>
      <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={T.stone100} strokeWidth={stroke}/>
        {segments.map((s, i) => {
          const len = (s.value / total) * C;
          const gap = 2;
          const dash = `${Math.max(0, len - gap)} ${C - len + gap}`;
          const dashOffset = -offset;
          offset += len;
          return (
            <circle key={i} cx={size/2} cy={size/2} r={radius}
              fill="none" stroke={s.color} strokeWidth={stroke}
              strokeDasharray={dash} strokeDashoffset={dashOffset} strokeLinecap="butt"/>
          );
        })}
      </svg>
      <div style={{
        position:'absolute', inset:0, display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center', textAlign:'center',
      }}>
        <div style={{
          fontFamily:T.fontData, fontSize:24, fontWeight:700,
          color: T.green, lineHeight:1, fontVariantNumeric:'tabular-nums',
        }}>{centerLabel}</div>
        {centerSub && <div style={{
          fontFamily:T.fontSans, fontSize:11, color:T.sec, marginTop:2,
        }}>{centerSub}</div>}
      </div>
    </div>
  );
};

// Legend row for donut
const LegendRow = ({ color, label, value }) => (
  <div style={{display:'flex', alignItems:'center', gap:8, fontSize:12, color:T.text, lineHeight:1.8}}>
    <span style={{width:8, height:8, borderRadius:2, background:color, flexShrink:0}}/>
    <span style={{color: T.sec}}>{label}:</span>
    <span style={{fontWeight:600, fontFamily:T.fontData}}>{value}</span>
  </div>
);

// Placeholder image card
const PlaceholderImage = ({ aspect='4/3' }) => (
  <div style={{
    aspectRatio: aspect, width:'100%', borderRadius:10,
    background:`repeating-linear-gradient(135deg, #E7E5E4 0 1px, #EDEBEA 1px 14px)`,
    border:`1px solid ${T.line}`,
    display:'flex', alignItems:'center', justifyContent:'center',
    color: T.muted, position:'relative', overflow:'hidden',
  }}>
    <div style={{
      position:'absolute', inset:0,
      background:'linear-gradient(180deg, rgba(245,245,244,.4), rgba(231,229,228,.7))',
    }}/>
    <div style={{position:'relative', display:'flex', flexDirection:'column', alignItems:'center', gap:6}}>
      <div style={{
        display:'flex', alignItems:'center', justifyContent:'center',
        width:44, height:44, borderRadius:10, background:'white',
        border:`1px solid ${T.line}`, color:T.muted,
      }}>
        <ImageIcon size={22}/>
      </div>
    </div>
  </div>
);

Object.assign(window, {
  T, Button, FilterChip, Tabs, InfoDot, Pill,
  CheckBadge, CrossBadge, ProgressBar, Donut, LegendRow, PlaceholderImage,
});


/* ===== data.jsx ===== */
// Property data + metric definitions
const PROPERTIES = [
  {
    id: 'p1',
    address: '23 Loch Street, Campsie 2194, NSW',
    type: 'House',
    typeIcon: 'Home',
    winner: true,
    price: 705000, priceLabel: '$705K',
    growth: 3.76, growthSign: 'pos',
    summary: 'This house at 23 Loch Street, Campsie, with an estimated value of $705,100, is well within the specified budget of $750,000 for a PPOR. It boasts a generous land size of 685m² and a north-east orientation.',
    estValue: 705000, estValueLabel: '$705K',
    landSize: '685 m²',
    propertySize: '—',
    unitSize: '—',
    ownedOutright: 24.1, ownedMortgage: 23.8, rented: 50.4, other: 1.6,
    ownerOccupier: 27.8,
    crimeScore: 12, violentCrimes: 8.2, propertyCrimes: 14.3,
    schoolScore: null,
    commuteScore: null,
    orientation: 'NE',
    servicesScore: 82,
    powerline: true, heritage: true, flood: true, bushfire: true, mainRoad: true,
  },
  {
    id: 'p2',
    address: '35 Loch Street, Campsie 2194, NSW',
    type: 'Unit',
    typeIcon: 'Building',
    winner: false,
    price: 1200000, priceLabel: '$1.2M',
    growth: 1.88, growthSign: 'pos',
    summary: 'The property at 35 Loch Street, Campsie, a unit with an estimated value of $1,199,000, is significantly above the $750,000 budget, making it unsuitable for the stated PPOR requirement.',
    estValue: 1200000, estValueLabel: '$1.2M',
    landSize: '308 m²',
    propertySize: '—',
    unitSize: '82 m²',
    ownedOutright: 24.1, ownedMortgage: 23.8, rented: 50.4, other: 1.6,
    ownerOccupier: 27.8,
    crimeScore: 12, violentCrimes: 8.2, propertyCrimes: 14.3,
    schoolScore: null,
    commuteScore: null,
    orientation: 'SW',
    servicesScore: 82,
    powerline: true, heritage: true, flood: true, bushfire: true, mainRoad: true,
  },
  {
    id: 'p3',
    address: '112 Beamish Street, Campsie 2194, NSW',
    type: 'Townhouse',
    typeIcon: 'Home',
    winner: false,
    price: 865000, priceLabel: '$865K',
    growth: 2.42, growthSign: 'pos',
    summary: 'This townhouse at 112 Beamish Street offers a middle ground — above budget by $115,000 but with strong positive price growth in a rapidly improving section of Campsie.',
    estValue: 865000, estValueLabel: '$865K',
    landSize: '210 m²',
    propertySize: '145 m²',
    unitSize: '—',
    ownedOutright: 22.0, ownedMortgage: 28.5, rented: 47.8, other: 1.7,
    ownerOccupier: 50.5,
    crimeScore: 18, violentCrimes: 9.1, propertyCrimes: 16.8,
    schoolScore: 74,
    commuteScore: 68,
    orientation: 'N',
    servicesScore: 88,
    powerline: true, heritage: true, flood: true, bushfire: true, mainRoad: false,
  },
  {
    id: 'p4',
    address: '9 Ninth Avenue, Campsie 2194, NSW',
    type: 'House',
    typeIcon: 'Home',
    winner: false,
    price: 730000, priceLabel: '$730K',
    growth: -0.42, growthSign: 'neg',
    summary: 'A smaller house priced just under budget. Subdued growth and a smaller 410m² lot pull down its overall score despite sitting in a safer catchment area.',
    estValue: 730000, estValueLabel: '$730K',
    landSize: '410 m²',
    propertySize: '118 m²',
    unitSize: '—',
    ownedOutright: 26.3, ownedMortgage: 31.2, rented: 41.1, other: 1.4,
    ownerOccupier: 57.5,
    crimeScore: 9, violentCrimes: 6.4, propertyCrimes: 11.2,
    schoolScore: 81,
    commuteScore: 62,
    orientation: 'E',
    servicesScore: 74,
    powerline: true, heritage: true, flood: true, bushfire: true, mainRoad: true,
  },
  {
    id: 'p5',
    address: '48 Evaline Street, Campsie 2194, NSW',
    type: 'Unit',
    typeIcon: 'Building',
    winner: false,
    price: 620000, priceLabel: '$620K',
    growth: 2.95, growthSign: 'pos',
    summary: 'A well-priced 2BR unit comfortably within budget. Limited land component but excellent walkability scores and proximity to the train station.',
    estValue: 620000, estValueLabel: '$620K',
    landSize: '—',
    propertySize: '—',
    unitSize: '68 m²',
    ownedOutright: 19.5, ownedMortgage: 20.2, rented: 58.4, other: 1.9,
    ownerOccupier: 39.7,
    crimeScore: 14, violentCrimes: 8.9, propertyCrimes: 15.1,
    schoolScore: 66,
    commuteScore: 92,
    orientation: 'NW',
    servicesScore: 94,
    powerline: true, heritage: true, flood: true, bushfire: true, mainRoad: false,
  },
];

// Row definitions — ordered as in the screenshots
const METRICS = [
  { id:'details', label:'Property Details', icon:'MapPin', type:'details' },
  { id:'images', label:'Property Images', icon:'ImageIcon', type:'images' },
  { id:'price', label:'Price', icon:'DollarSign', type:'price' },
  { id:'score', label:'Overall Score', icon:'Target', type:'score', tip:'Weighted score against your goal & preferences' },
  { id:'summary', label:'Property Summary', icon:'Sparkles', type:'summary' },
  { id:'estValue', label:'Estimated Value', icon:'DollarSign', type:'estValue' },
  { id:'landSize', label:'Land Size', icon:'Layers', type:'text', field:'landSize' },
  { id:'propertySize', label:'Property Size', icon:'Home', type:'text', field:'propertySize' },
  { id:'unitSize', label:'Unit Size', icon:'Maximize', type:'text', field:'unitSize' },
  { id:'owner', label:'Owner Occupier', icon:'User', type:'donut' },
  { id:'crime', label:'Crime Score', icon:'Shield', type:'crime' },
  { id:'school', label:'School Score', icon:'School', type:'progress', field:'schoolScore' },
  { id:'commute', label:'Commute Score', icon:'Car', type:'progress', field:'commuteScore' },
  { id:'orientation', label:'Orientation', icon:'Compass', type:'text', field:'orientation' },
  { id:'services', label:'Services Score', icon:'Store', type:'progress', field:'servicesScore' },
  { id:'powerline', label:'Powerline Proximity', icon:'Zap', type:'bool', field:'powerline' },
  { id:'heritage', label:'Heritage Overlay', icon:'Landmark', type:'bool', field:'heritage' },
  { id:'flood', label:'Flood Zone', icon:'Droplets', type:'bool', field:'flood' },
  { id:'bushfire', label:'Bushfire Zone', icon:'Flame', type:'bool', field:'bushfire' },
  { id:'mainRoad', label:'On Main road?', icon:'Navigation', type:'bool', field:'mainRoad' },
];

Object.assign(window, { PROPERTIES, METRICS });


/* ===== rows.jsx ===== */
// Metric rows — one component per row type

const ICONS = {
  MapPin, ImageIcon, DollarSign, Target, Sparkles, Layers, Home, Maximize,
  User, Shield, School, Car, Compass, Store, Zap, Landmark, Droplets,
  Flame, Navigation, Building,
};

// Row label column
const RowLabel = ({ icon, label, tip }) => {
  const Icon = ICONS[icon] || Info;
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:10, padding:'20px 24px',
      fontFamily:T.fontSans, fontSize:14, fontWeight:600, color:T.text,
    }}>
      <Icon size={16} style={{color: T.sec}}/>
      <span>{label}</span>
      <InfoDot title={tip || label}/>
    </div>
  );
};

// Generic row shell: 1 label column + N data columns
const Row = ({ children, style }) => (
  <div style={{
    display:'grid',
    gridTemplateColumns: `minmax(220px, 220px) 1fr`,
    borderTop: `1px solid ${T.line}`,
    ...style,
  }}>{children}</div>
);

const ValueCells = ({ count, children }) => (
  <div style={{
    display:'grid', gridTemplateColumns: `repeat(${count}, 1fr)`,
    alignItems:'center',
  }}>{children}</div>
);

const Cell = ({ children, style }) => (
  <div style={{
    padding:'20px 20px', textAlign:'center',
    display:'flex', alignItems:'center', justifyContent:'center',
    minHeight: 72, ...style,
  }}>{children}</div>
);

// ----- Row renderers -----

const DetailsRow = ({ props }) => (
  <Row>
    <RowLabel icon="MapPin" label="Property Details" tip="Address and property type"/>
    <ValueCells count={props.length}>
      {props.map(p => {
        const TypeIcon = ICONS[p.typeIcon] || Home;
        return (
          <Cell key={p.id} style={{flexDirection:'column', gap:8}}>
            {p.winner && (
              <Pill variant="trophy" icon={<Trophy size={10}/>}>Winner</Pill>
            )}
            <div style={{
              fontFamily:T.fontSans, fontWeight:600, fontSize:14, color:T.text,
              textAlign:'center',
            }}>{p.address}</div>
            <div style={{
              display:'inline-flex', alignItems:'center', gap:6,
              fontFamily:T.fontSans, fontSize:13, color:T.sec,
            }}>
              <TypeIcon size={14}/>
              <span>{p.type}</span>
            </div>
          </Cell>
        );
      })}
    </ValueCells>
  </Row>
);

const ImagesRow = ({ props }) => (
  <Row>
    <RowLabel icon="ImageIcon" label="Property Images" tip="Listing photos"/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id} style={{padding:'16px 20px'}}>
          <div style={{width:'100%', maxWidth:240}}>
            <PlaceholderImage aspect="4/3"/>
          </div>
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

const PriceRow = ({ props }) => (
  <Row>
    <RowLabel icon="DollarSign" label="Price" tip="Listing or last-sold price"/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id}>
          <span style={{
            fontFamily:T.fontData, fontSize:18, fontWeight:700, color:T.text,
            fontVariantNumeric:'tabular-nums',
          }}>{p.priceLabel}</span>
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

const ScoreRow = ({ props }) => (
  <Row>
    <RowLabel icon="Target" label="Overall Score" tip="Growth vs median prediction"/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id}>
          <span style={{
            fontFamily:T.fontData, fontSize:18, fontWeight:700,
            color: p.growthSign === 'neg' ? T.red : T.green,
            fontVariantNumeric:'tabular-nums',
          }}>
            {p.growth > 0 ? '+' : ''}{p.growth.toFixed(2)}%
          </span>
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

const SummaryRow = ({ props, expanded, onToggle }) => (
  <Row>
    <RowLabel icon="Sparkles" label="Property Summary" tip="AI-generated summary"/>
    <ValueCells count={props.length}>
      {props.map(p => {
        const isExpanded = expanded[p.id];
        const text = p.summary;
        const truncated = !isExpanded && text.length > 165;
        const display = truncated ? text.slice(0, 165) + '…' : text;
        return (
          <Cell key={p.id} style={{flexDirection:'column', alignItems:'flex-start', textAlign:'left', gap:4, padding:'20px 20px'}}>
            <p style={{
              fontFamily:T.fontSans, fontSize:12, lineHeight:1.55, color:T.sec, margin:0,
            }}>{display}</p>
            {text.length > 165 && (
              <button onClick={()=>onToggle(p.id)} style={{
                fontFamily:T.fontSans, fontSize:12, fontWeight:600, color: T.indigo,
                background:'none', border:'none', padding:0, cursor:'pointer',
              }}>{isExpanded ? 'Show less' : 'Show more'}</button>
            )}
          </Cell>
        );
      })}
    </ValueCells>
  </Row>
);

const TextRow = ({ props, metric }) => (
  <Row>
    <RowLabel icon={metric.icon} label={metric.label}/>
    <ValueCells count={props.length}>
      {props.map(p => {
        const v = p[metric.field];
        const empty = v == null || v === '—';
        return (
          <Cell key={p.id}>
            <span style={{
              fontFamily:T.fontSans, fontSize:14, color: empty ? T.muted : T.text,
              fontWeight: empty ? 400 : 500,
            }}>{empty ? '—' : v}</span>
          </Cell>
        );
      })}
    </ValueCells>
  </Row>
);

const EstValueRow = ({ props }) => (
  <Row>
    <RowLabel icon="DollarSign" label="Estimated Value" tip="PropTrack AVM estimate"/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id}>
          <span style={{
            fontFamily:T.fontData, fontSize:18, fontWeight:700, color:T.text,
            fontVariantNumeric:'tabular-nums',
          }}>{p.estValueLabel}</span>
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

const OwnerDonutRow = ({ props }) => (
  <Row>
    <RowLabel icon="User" label="Owner Occupier" tip="ABS census ownership breakdown"/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id} style={{flexDirection:'column', gap:14, padding:'24px 20px'}}>
            <Donut
              size={132}
              segments={[
                { value: p.ownedOutright, color: '#6FA417' },
                { value: p.ownedMortgage, color: '#ABE435' },
                { value: p.rented,        color: '#4C3AED' },
                { value: p.other,         color: '#7E86FB' },
              ]}
              centerLabel={`${p.ownerOccupier}%`}
            />
            <div style={{display:'flex', flexDirection:'column', alignItems:'flex-start', gap:2}}>
              <LegendRow color="#6FA417" label="Owned Outright" value={`${p.ownedOutright}%`}/>
              <LegendRow color="#ABE435" label="Owned with Mortgage" value={`${p.ownedMortgage}%`}/>
              <LegendRow color="#4C3AED" label="Rented" value={`${p.rented}%`}/>
              <LegendRow color="#7E86FB" label="Other" value={`${p.other}%`}/>
            </div>
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

const CrimeRow = ({ props }) => (
  <Row>
    <RowLabel icon="Shield" label="Crime Score" tip="Lower is better"/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id} style={{flexDirection:'column', gap:10, padding:'20px'}}>
          <div style={{width:'100%'}}>
            <ProgressBar value={p.crimeScore}/>
          </div>
          <div style={{fontFamily:T.fontSans, fontSize:12, color:T.sec, textAlign:'center', lineHeight:1.6}}>
            <div>Violent Crimes per 1000ppl: <b style={{color:T.text, fontFamily:T.fontData}}>{p.violentCrimes}</b></div>
            <div>Property Crimes per 1000ppl: <b style={{color:T.text, fontFamily:T.fontData}}>{p.propertyCrimes}</b></div>
          </div>
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

const ProgressRow = ({ props, metric }) => (
  <Row>
    <RowLabel icon={metric.icon} label={metric.label}/>
    <ValueCells count={props.length}>
      {props.map(p => {
        const v = p[metric.field];
        return (
          <Cell key={p.id} style={{padding:'20px'}}>
            {v == null
              ? <span style={{color:T.muted, fontSize:14}}>—</span>
              : <div style={{width:'100%'}}><ProgressBar value={v}/></div>}
          </Cell>
        );
      })}
    </ValueCells>
  </Row>
);

const BoolRow = ({ props, metric }) => (
  <Row>
    <RowLabel icon={metric.icon} label={metric.label}/>
    <ValueCells count={props.length}>
      {props.map(p => (
        <Cell key={p.id}>
          {p[metric.field] ? <CheckBadge/> : <CrossBadge/>}
        </Cell>
      ))}
    </ValueCells>
  </Row>
);

// Dispatch
const MetricRow = ({ metric, props, expanded, onToggleExpand }) => {
  switch (metric.type) {
    case 'details': return <DetailsRow props={props}/>;
    case 'images':  return <ImagesRow props={props}/>;
    case 'price':   return <PriceRow props={props}/>;
    case 'score':   return <ScoreRow props={props}/>;
    case 'summary': return <SummaryRow props={props} expanded={expanded} onToggle={onToggleExpand}/>;
    case 'estValue':return <EstValueRow props={props}/>;
    case 'text':    return <TextRow props={props} metric={metric}/>;
    case 'donut':   return <OwnerDonutRow props={props}/>;
    case 'crime':   return <CrimeRow props={props}/>;
    case 'progress':return <ProgressRow props={props} metric={metric}/>;
    case 'bool':    return <BoolRow props={props} metric={metric}/>;
    default: return null;
  }
};

Object.assign(window, { MetricRow });


/* ===== app.jsx ===== */
// Main App — Property Analysis Results
const TWEAKS_DEFAULTS = window.__TWEAKS__;

function useEditMode(defaults, onPersist) {
  const [values, setValues] = useState(defaults);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({type: '__edit_mode_available'}, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const set = (key, val) => {
    setValues(v => ({...v, [key]: val}));
    window.parent.postMessage({type:'__edit_mode_set_keys', edits:{[key]: val}}, '*');
  };
  return { values, set, open };
}

function App() {
  const { values: tweaks, set: setTweak, open: tweaksOpen } = useEditMode(TWEAKS_DEFAULTS);
  const [tab, setTab] = useState(tweaks.activeTab || 'comparison');
  const [propertyCount, setPropertyCount] = useState(Math.min(5, Math.max(2, tweaks.propertyCount || 2)));
  const [expanded, setExpanded] = useState({});

  useEffect(() => { setTab(tweaks.activeTab || 'comparison'); }, [tweaks.activeTab]);
  useEffect(() => { setPropertyCount(Math.min(5, Math.max(2, tweaks.propertyCount || 2))); }, [tweaks.propertyCount]);

  const visible = PROPERTIES.slice(0, propertyCount);

  const toggleExpand = (id) => setExpanded(e => ({...e, [id]: !e[id]}));

  const addProperty = () => {
    if (propertyCount < 5) {
      const n = propertyCount + 1;
      setPropertyCount(n);
      setTweak('propertyCount', n);
    }
  };
  const removeProperty = () => {
    if (propertyCount > 2) {
      const n = propertyCount - 1;
      setPropertyCount(n);
      setTweak('propertyCount', n);
    }
  };

  return (
    <div style={{minHeight:'100vh', background: T.bg, paddingBottom: 120}}>
      {/* Top bar */}
      <div style={{
        position:'sticky', top:0, zIndex:20,
        background:'rgba(250,250,249,.85)', backdropFilter:'blur(12px)',
        borderBottom:`1px solid ${T.line}`,
      }}>
        <div style={{
          maxWidth: 1280, margin:'0 auto', padding:'18px 32px',
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:16,
        }}>
          <div style={{display:'flex', alignItems:'center', gap:16}}>
            <button aria-label="Back" style={{
              width:38, height:38, borderRadius:10, border:`1px solid ${T.line}`,
              background:'white', display:'flex', alignItems:'center', justifyContent:'center',
              cursor:'pointer', color: T.text,
            }}><ArrowLeft size={18}/></button>
            <h1 style={{
              fontFamily: T.fontCooper, fontSize: 36, fontWeight:400,
              letterSpacing:'-.01em', color: T.text, margin:0, lineHeight:1.1,
            }}>Property Analysis Results</h1>
          </div>
          <Button variant="secondary" size="md" iconL={<FileText size={14}/>}>Export report</Button>
        </div>
      </div>

      <div style={{maxWidth: 1280, margin:'0 auto', padding:'28px 32px 0'}}>
        {/* Filter chips */}
        <div style={{display:'flex', gap:10, flexWrap:'wrap', marginBottom: 24}}>
          <FilterChip icon={<Target size={14}/>}>Principal Place of Residence (PPOR)</FilterChip>
          <FilterChip icon={<DollarSign size={14}/>}>$500K – $750K</FilterChip>
          <FilterChip icon={<ClipboardCheck size={14}/>}>No must-haves specified</FilterChip>
          <div style={{marginLeft:'auto', display:'flex', gap:8, alignItems:'center'}}>
            <span style={{
              fontFamily:T.fontMono, fontSize:11, fontWeight:600, color:T.sec,
              textTransform:'uppercase', letterSpacing:'.04em',
            }}>{propertyCount}/5 Properties</span>
            <Button variant="ghost" size="sm" onClick={removeProperty}
              style={{opacity: propertyCount <= 2 ? .4 : 1, cursor: propertyCount <= 2 ? 'not-allowed':'pointer'}}
              iconL={<X size={12}/>}>Remove</Button>
            <Button variant="ghost" size="sm" onClick={addProperty}
              style={{opacity: propertyCount >= 5 ? .4 : 1, cursor: propertyCount >= 5 ? 'not-allowed':'pointer'}}
              iconL={<Plus size={12}/>}>Add property</Button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{marginBottom: 28}}>
          <Tabs
            value={tab}
            onChange={(t)=>{setTab(t); setTweak('activeTab', t);}}
            tabs={[
              {id:'overview', label:'Overview'},
              {id:'comparison', label:'Comparison'},
              {id:'ask', label:'Ask AI'},
            ]}
          />
        </div>

        {tab === 'comparison' && (
          <>
            {/* Executive Summary */}
            {tweaks.showExecutiveSummary && (
              <div style={{
                background: T.indigo50, border:`1px solid ${T.indigo100}`,
                borderRadius: 0, padding:'24px 28px', marginBottom: 40,
              }}>
                <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:10}}>
                  <h2 style={{
                    fontFamily:T.fontCooper, fontSize:24, fontWeight:400,
                    color:T.text, margin:0, lineHeight:1.2,
                  }}>Executive Summary</h2>
                  <Pill variant="indigo" icon={<Sparkles size={10}/>}>AI Analysis</Pill>
                </div>
                <p style={{
                  fontFamily:T.fontSans, fontSize:14, lineHeight:1.65,
                  color:T.text, margin:0, maxWidth: 980,
                }}>
                  Of the {['one','two','three','four','five'][propertyCount-1]} properties evaluated for a Principal Place of Residence (PPOR) with a budget of $750,000, only <b>23 Loch Street</b> is financially viable. This property, a house in Campsie, is within the budget, offering a substantial land size, though it is situated in a suburb experiencing negative price growth and a significant population decline. In contrast, 35 Loch Street, a unit, significantly exceeds the allocated budget, rendering it unsuitable for this PPOR requirement, despite its suburb showing positive price growth. Both properties are located in a suburb with similar community, safety, and amenity characteristics, including a shared public school catchment.
                </p>
              </div>
            )}

            {/* Comparison table */}
            <div style={{
              background:'white', border:`1px solid ${T.line}`,
              borderRadius: 0, overflow:'visible',
            }}>
              {METRICS.map((m, idx) => {
                const isDetails = m.id === 'details';
                const row = (
                  <MetricRow
                    key={m.id}
                    metric={m}
                    props={visible}
                    expanded={expanded}
                    onToggleExpand={toggleExpand}
                  />
                );
                if (isDetails) {
                  return (
                    <div key={m.id} style={{
                      position:'sticky', top: 74, zIndex: 10,
                      background:'white',
                      boxShadow:'0 1px 0 0 ' + T.line + ', 0 6px 12px -8px rgba(0,0,0,.08)',
                    }}>
                      {row}
                    </div>
                  );
                }
                return row;
              })}
            </div>

            {/* Footer actions */}
            <div style={{display:'flex', justifyContent:'flex-end', gap:12, marginTop: 32}}>
              <Button variant="secondary" size="lg">Start new comparison</Button>
              <Button variant="primary" size="lg" iconL={<Download size={14}/>}>Export report</Button>
            </div>
          </>
        )}

        {tab === 'overview' && <EmptyTab title="Overview" desc="A high-level dashboard view lives here — top metrics, winner callout, map, and suburb context."/>}
        {tab === 'ask' && <EmptyTab title="Ask AI" desc="Chat with Propia about your shortlist. Ask about growth drivers, catchments, strata, rental demand — anything."/>}
      </div>

      {/* Tweaks panel */}
      {tweaksOpen && (
        <div style={{
          position:'fixed', bottom:24, right:24, zIndex:100, width: 300,
          background:'white', border:`1px solid ${T.line}`, borderRadius: 14,
          boxShadow:'0 25px 50px -12px rgba(0,0,0,.25)', overflow:'hidden',
        }}>
          <div style={{
            padding:'14px 18px', borderBottom:`1px solid ${T.line}`,
            fontFamily:T.fontMono, fontSize:12, fontWeight:600,
            textTransform:'uppercase', letterSpacing:'.04em', color: T.text,
          }}>Tweaks</div>
          <div style={{padding:18, display:'flex', flexDirection:'column', gap:16}}>
            <div>
              <div style={{
                fontFamily:T.fontMono, fontSize:10, fontWeight:600, color:T.sec,
                textTransform:'uppercase', letterSpacing:'.04em', marginBottom:8,
              }}>Properties shown</div>
              <div style={{display:'flex', gap:6}}>
                {[2,3,4,5].map(n => (
                  <button key={n} onClick={()=>{setPropertyCount(n); setTweak('propertyCount', n);}} style={{
                    flex:1, padding:'8px 0', borderRadius:8,
                    border:`1px solid ${propertyCount===n ? T.indigo : T.line}`,
                    background: propertyCount===n ? T.indigo : 'white',
                    color: propertyCount===n ? 'white' : T.text,
                    fontFamily:T.fontData, fontSize:13, fontWeight:600, cursor:'pointer',
                  }}>{n}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{
                fontFamily:T.fontMono, fontSize:10, fontWeight:600, color:T.sec,
                textTransform:'uppercase', letterSpacing:'.04em', marginBottom:8,
              }}>Active tab</div>
              <div style={{display:'flex', gap:6}}>
                {[{id:'overview',label:'Overview'},{id:'comparison',label:'Compare'},{id:'ask',label:'Ask AI'}].map(t => (
                  <button key={t.id} onClick={()=>{setTab(t.id); setTweak('activeTab', t.id);}} style={{
                    flex:1, padding:'8px 0', borderRadius:8,
                    border:`1px solid ${tab===t.id ? T.indigo : T.line}`,
                    background: tab===t.id ? T.indigo : 'white',
                    color: tab===t.id ? 'white' : T.text,
                    fontFamily:T.fontSans, fontSize:12, fontWeight:600, cursor:'pointer',
                  }}>{t.label}</button>
                ))}
              </div>
            </div>
            <label style={{
              display:'flex', alignItems:'center', justifyContent:'space-between',
              fontFamily:T.fontSans, fontSize:13, color:T.text, cursor:'pointer',
            }}>
              <span>Executive Summary</span>
              <input type="checkbox" checked={!!tweaks.showExecutiveSummary}
                onChange={e => setTweak('showExecutiveSummary', e.target.checked)}
                style={{width:18, height:18, accentColor: T.indigo}}/>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

const EmptyTab = ({ title, desc }) => (
  <div style={{
    border:`1px dashed ${T.line}`, borderRadius:14, padding:'64px 32px',
    textAlign:'center', background:'white',
  }}>
    <h3 style={{
      fontFamily:T.fontCooper, fontSize:28, fontWeight:400, color:T.text, margin:'0 0 8px',
    }}>{title}</h3>
    <p style={{
      fontFamily:T.fontSans, fontSize:14, color:T.sec, margin:0, maxWidth:440,
      marginLeft:'auto', marginRight:'auto', lineHeight:1.6,
    }}>{desc}</p>
    <div style={{marginTop:20}}>
      <Pill variant="default">Preview — switch to Comparison tab</Pill>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

