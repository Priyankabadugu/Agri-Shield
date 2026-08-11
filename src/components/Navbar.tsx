import React from 'react';
import {
  ShieldAlert,
  Leaf,
  CloudSun,
  MapPin,
  Map,
  Radio,
  MessageSquareCode,
  CalendarDays,
  TrendingUp,
  Globe2,
  Wifi,
  WifiOff,
  BellRing,
  Download,
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedLanguage: string;
  setSelectedLanguage: (lang: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  outbreakCount: number;
  onOpenReportModal: () => void;
}

export const LANGUAGES = [
  { code: 'English', label: 'English (US)' },
  { code: 'Hindi', label: 'हिंदी (Hindi)' },
  { code: 'Spanish', label: 'Español (Spanish)' },
  { code: 'Swahili', label: 'Kiswahili (Swahili)' },
  { code: 'French', label: 'Français (French)' },
  { code: 'Punjabi', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'Telugu', label: 'తెలుగు (Telugu)' },
  { code: 'Marathi', label: 'मराठी (Marathi)' },
];

export const LOCATIONS = [
  'Punjab, India',
  'Iowa, United States',
  'Nairobi, Kenya',
  'São Paulo, Brazil',
  'Central Valley, California',
  'Maharashtra, India',
  'Andalusia, Spain',
  'West Java, Indonesia',
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedLanguage,
  setSelectedLanguage,
  selectedLocation,
  setSelectedLocation,
  isOffline,
  setIsOffline,
  outbreakCount,
  onOpenReportModal,
}) => {
  const navItems = [
    { id: 'diagnosis', label: 'AI Disease Detector', icon: Leaf },
    { id: 'weather', label: 'Weather Action Window', icon: CloudSun },
    { id: 'gis', label: 'Satellite & Field GIS', icon: Map },
    { id: 'outbreak', label: 'Outbreak Radar', icon: Radio, badge: outbreakCount },
    { id: 'chatbot', label: 'Voice Agronomist', icon: MessageSquareCode },
    { id: 'calendar', label: 'Crop Calendar', icon: CalendarDays },
    { id: 'sustainability', label: 'Sustainability & ROI', icon: TrendingUp },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-100 shadow-xl" id="app-header">
      {/* Top Emergency & Settings Bar */}
      <div className="max-w-7xl mx-auto px-4 py-2 border-b border-slate-800/80 flex flex-wrap items-center justify-between text-xs gap-2">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full text-emerald-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>AgriShield System Active</span>
          </div>

          <div className="flex items-center space-x-1.5 text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>Farm Region:</span>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-slate-800 text-slate-200 border border-slate-700 rounded px-2 py-0.5 text-xs font-medium focus:outline-none focus:border-emerald-500"
              id="location-selector"
            >
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Outbreak Alert Pill */}
          <button
            onClick={() => setActiveTab('outbreak')}
            className="flex items-center space-x-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-1 rounded-full hover:bg-amber-500/30 transition-all"
            id="outbreak-alert-pill"
          >
            <BellRing className="w-3.5 h-3.5 animate-bounce text-amber-400" />
            <span className="font-semibold">{outbreakCount} Regional Alerts Near You</span>
          </button>

          {/* Offline Support Toggle */}
          <button
            onClick={() => setIsOffline(!isOffline)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full border text-xs font-medium transition-all ${
              isOffline
                ? 'bg-amber-950/80 border-amber-600 text-amber-300'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
            }`}
            title="Simulate low-connectivity offline field mode"
            id="offline-toggle-button"
          >
            {isOffline ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isOffline ? 'Offline Sync Mode' : 'Online'}</span>
          </button>

          {/* Language Selector */}
          <div className="flex items-center space-x-1.5 text-slate-300">
            <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-slate-800 text-slate-200 border border-slate-700 rounded px-2 py-0.5 text-xs font-medium focus:outline-none focus:border-cyan-500"
              id="language-selector"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onOpenReportModal}
            className="flex items-center space-x-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-2.5 py-1 rounded text-xs transition-colors shadow-sm"
            id="export-advisory-button"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Advisory Card</span>
          </button>
        </div>
      </div>

      {/* Main Logo & Nav Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo */}
        <div
          onClick={() => setActiveTab('diagnosis')}
          className="flex items-center space-x-3 cursor-pointer group select-none"
          id="brand-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 p-0.5 shadow-lg shadow-emerald-900/30 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-black tracking-tight bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                AgriShield AI
              </span>
              <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded uppercase">
                v2.5
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-normal">Next-Gen Precision Agronomy & Crop Shield</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none" id="main-nav-tabs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
                id={`nav-tab-${item.id}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && item.badge > 0 ? (
                  <span className="ml-1 bg-amber-500 text-slate-950 font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
