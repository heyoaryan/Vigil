import {
  LayoutDashboard, Zap, Users, Cpu, Wind, Map, Eye, FileText,
  TrendingUp, Clock, GitBranch, AlertTriangle, MessageSquare, Shield,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    label: 'Core',
    items: [
      { id: 'dashboard', label: 'Overview',     icon: LayoutDashboard },
      { id: 'risk',      label: 'Risk Engine',  icon: Zap, badge: 'LIVE', badgeColor: 'text-amber-600 bg-amber-50 border border-amber-200' },
    ],
  },
  {
    label: 'Digital Twins',
    items: [
      { id: 'workers',     label: 'Worker Twin',  icon: Users },
      { id: 'machines',    label: 'Machine Twin', icon: Cpu },
      { id: 'environment', label: 'Environment',  icon: Wind },
    ],
  },
  {
    label: 'Surveillance',
    items: [
      { id: 'heatmap', label: 'Safety Heatmap', icon: Map },
      { id: 'cctv',    label: 'CCTV & PPE',     icon: Eye },
      { id: 'permits', label: 'Permit Intel',   icon: FileText },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { id: 'crystal',     label: 'Crystal Ball', icon: TrendingUp },
      { id: 'timemachine', label: 'Time Machine', icon: Clock },
      { id: 'domino',      label: 'Domino Sim',   icon: GitBranch },
      { id: 'emergency',   label: 'Emergency',    icon: AlertTriangle, alert: true },
      { id: 'safetygpt',   label: 'Vigil GPT',    icon: MessageSquare, badge: 'AI', badgeColor: 'text-emerald-600 bg-emerald-50 border border-emerald-200' },
    ],
  },
];

interface SidebarProps { active: string; onChange: (id: string) => void; }

export default function Sidebar({ active, onChange }: SidebarProps) {
  return (
    <aside
      className="fixed left-0 top-0 h-screen w-[220px] flex flex-col z-40 bg-white"
      style={{ borderRight: '1px solid #e2e8f0' }}
    >
      {/* Logo */}
      <div className="px-4 pt-5 pb-4" style={{ borderBottom: '1px solid #e2e8f0' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 bg-slate-900">
            <Shield size={14} className="text-white" />
          </div>
          <div>
            <p className="text-[14px] font-black text-slate-900 leading-none tracking-tight">Vigil</p>
            <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Industrial Safety Intelligence</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="label px-2 mb-1.5">{group.label}</p>
            <div className="space-y-0.5">
              {group.items.map(({ id, label, icon: Icon, badge, badgeColor, alert }) => {
                const isActive = active === id;
                return (
                  <button
                    key={id}
                    onClick={() => onChange(id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-all duration-150 relative group ${
                      isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                    style={isActive ? { border: '1px solid rgba(37,99,235,0.15)' } : { border: '1px solid transparent' }}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-blue-600" />
                    )}
                    <Icon
                      size={14}
                      className={`shrink-0 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}
                    />
                    <span className="text-[13px] font-medium flex-1 truncate">{label}</span>
                    {alert && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0"
                        style={{ boxShadow: '0 0 5px rgba(239,68,68,0.5)', animation: 'blink 1.2s ease-in-out infinite' }} />
                    )}
                    {badge && !alert && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${badgeColor}`}>{badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3" style={{ borderTop: '1px solid #e2e8f0' }}>
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-2 h-2">
            <div className="absolute inset-0 bg-emerald-400 rounded-full pulse-ring opacity-60" />
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          </div>
          <div>
            <p className="text-[11px] text-emerald-600 font-semibold leading-none">All sensors online</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Plant A · Mumbai · UTC+5:30</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
