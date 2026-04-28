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
