import { useState, useEffect } from 'react';
import { Bell, Search, ChevronDown, ArrowLeft, AlertTriangle, X, MonitorX } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import IndustryLogin from './pages/IndustryLogin';
import Dashboard from './pages/Dashboard';
import RiskEngine from './pages/RiskEngine';
import WorkerTwin from './pages/WorkerTwin';
import MachineTwin from './pages/MachineTwin';
import Environment from './pages/Environment';
import Heatmap from './pages/Heatmap';
import CCTV from './pages/CCTV';
import Permits from './pages/Permits';
import CrystalBall from './pages/CrystalBall';
import TimeMachine from './pages/TimeMachine';
import DominoSim from './pages/DominoSim';
import Emergency from './pages/Emergency';
import SafetyGPT from './pages/SafetyGPT';

const PAGES: Record<string, React.ComponentType> = {
  dashboard: Dashboard, risk: RiskEngine, workers: WorkerTwin, machines: MachineTwin,
  environment: Environment, heatmap: Heatmap, cctv: CCTV, permits: Permits,
  crystal: CrystalBall, timemachine: TimeMachine, domino: DominoSim,
  emergency: Emergency, safetygpt: SafetyGPT,
};

const ALERTS_DATA = [
  { id: 1, zone: 'Zone B-3',    msg: 'Gas level critical — 850ppm',      level: 'critical', time: '09:42' },
  { id: 2, zone: 'Zone A-1',    msg: 'PPE violation — no helmet',         level: 'high',     time: '09:38' },
  { id: 3, zone: 'Machine M-07', msg: 'Vibration anomaly detected',       level: 'high',     time: '09:31' },
];

const levelTxt: Record<string,string> = { critical:'text-red-600', high:'text-orange-600', medium:'text-amber-600' };
const levelBg:  Record<string,string>  = { critical:'bg-red-50',   high:'bg-orange-50',    medium:'bg-amber-50'   };
const levelBdr: Record<string,string>  = { critical:'border-red-200', high:'border-orange-200', medium:'border-amber-200' };

const MIN_SCREEN_WIDTH = 1024;

function ScreenLock() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-sm w-full bg-white border border-slate-200 rounded-2xl p-6 text-center shadow-sm">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-50 border border-red-100 mx-auto mb-4">
          <MonitorX size={22} className="text-red-600" />
        </div>
        <h2 className="text-[16px] font-bold text-slate-900 mb-2">Screen Not Supported</h2>
        <p className="text-[12px] text-slate-500 leading-relaxed">
          Vigil Dashboard requires a minimum screen width of <span className="font-semibold text-slate-700">{MIN_SCREEN_WIDTH}px</span>.
          <br />
          Please open this page on a laptop or larger screen.
        </p>
      </div>
    </div>
  );
}

function useScreenWidth() {
  const [width, setWidth] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : MIN_SCREEN_WIDTH));
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}

export default function App() {
  const [view, setView]         = useState<'landing'|'login'|'app'>('landing');
  const [active, setActive]     = useState('dashboard');
  const [showNotifs, setShowNotifs] = useState(false);
  const [industry, setIndustry] = useState('');
  const width = useScreenWidth();
  const showLock = view !== 'landing' && width < MIN_SCREEN_WIDTH;

  if (showLock) return <ScreenLock />;

  if (view === 'landing') return <Landing onEnter={() => setView('login')} />;
  if (view === 'login')  return <IndustryLogin onLogin={(ind) => { setIndustry(ind); setView('app'); }} onClose={() => setView('landing')} />;

  const Page = PAGES[active] ?? Dashboard;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar active={active} onChange={setActive} />

      <main className="ml-[220px] min-h-screen">
        {/* Topbar */}
        <header
          className="sticky top-0 z-30 px-6 py-3 flex items-center justify-between bg-white"
          style={{ borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        >
          <div className="flex items-center gap-3">
            <button onClick={() => setView('landing')} className="btn-ghost">
              <ArrowLeft size={13} /> Home
            </button>
            <div className="w-px h-4 bg-slate-200" />
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input placeholder="Search workers, zones, machines…" className="input-field w-64 pl-9 py-1.5 text-[13px]" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Alert pill */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full blink" />
              <span className="text-[11px] text-red-600 font-semibold">2 Critical Alerts</span>
            </div>

            {/* Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifs(v => !v)}
                className="relative w-8 h-8 rounded-lg flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 transition-all"
              >
                <Bell size={14} className="text-slate-500" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {showNotifs && (
                <div
                  className="absolute right-0 top-full mt-2 w-72 rounded-xl overflow-hidden z-50 bg-white"
                  style={{ border: '1px solid #e2e8f0', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <p className="text-[13px] font-semibold text-slate-800">Notifications</p>
                    <button onClick={() => setShowNotifs(false)}><X size={13} className="text-slate-400" /></button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {ALERTS_DATA.map(a => (
                      <div key={a.id} className={`flex items-start gap-3 px-4 py-3 border-b border-slate-50 ${levelBg[a.level]}`}>
                        <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 bg-white border ${levelBdr[a.level]}`}>
                          <AlertTriangle size={11} className={levelTxt[a.level]} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-[12px] font-medium truncate ${levelTxt[a.level]}`}>{a.msg}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5">{a.zone} · {a.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2">
                    <button className="text-[11px] text-blue-600 hover:text-blue-700 transition-colors font-medium">View all alerts →</button>
                  </div>
                </div>
              )}
            </div>

            {/* User */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[11px] font-bold"
                style={{ background: 'linear-gradient(135deg,#2563eb,#0891b2)' }}>
                {industry.charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:block">
                <p className="text-[12px] font-semibold text-slate-800 leading-none">{industry}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Industry Account</p>
              </div>
              <ChevronDown size={12} className="text-slate-400" />
            </div>
          </div>
        </header>

        <div className="p-6 max-w-[1400px]">
          <Page />
        </div>
      </main>

      {showNotifs && <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />}
    </div>
  );
}
