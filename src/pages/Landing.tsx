import { useState, useEffect } from 'react';
import {
  Shield, Zap, Users, Cpu, Wind, Map, Eye, FileText,
  TrendingUp, Clock, GitBranch, AlertTriangle, MessageSquare,
  ArrowRight, CheckCircle2, XCircle, Activity, Layers, Building2,
  BarChart3, Lock, Globe, X, Factory, Flame, Construction, HardHat, Truck,
  Menu,
} from 'lucide-react';

const NAV_LINKS = [
  { id: 'problem',  label: 'Problem'  },
  { id: 'features', label: 'Features' },
  { id: 'about',    label: 'Who We Are' },
  { id: 'benefits', label: 'Benefits' },
];

const FEATURES = [
  {
    icon: Zap,
    title: 'Compound Risk Engine',
    desc: 'Multi-factor threat correlation with weighted AI scoring',
    tag: 'Core',
    detail: 'Simultaneously analyses gas levels, machine vibrations, worker proximity, environmental conditions, and permit status. Assigns a dynamic compound risk score using weighted AI — so you see danger before any single sensor would trigger an alarm.',
  },
  {
    icon: Users,
    title: 'Worker Digital Twin',
    desc: 'Live heart rate, fatigue index & PPE per worker',
    detail: 'Every worker has a real-time digital clone: heart rate, fatigue score, location, PPE status, and shift duration. Supervisors get early warnings when a worker is approaching physiological limits, enabling proactive intervention.',
  },
  {
    icon: Cpu,
    title: 'Machine Digital Twin',
    desc: 'Predictive maintenance with failure forecasting',
    detail: 'Machines stream vibration, temperature, power draw, and cycle data. The platform models each machine\'s degradation curve and forecasts failures days in advance — cutting unplanned downtime and preventing hazardous breakdowns.',
  },
  {
    icon: Wind,
    title: 'Environment Twin',
    desc: 'Gas, temperature, humidity & dust tracking',
    detail: 'Continuous monitoring of flammable gas (MQ2/MQ5), toxic levels (CO, H₂S), temperature anomalies, humidity, and particulate density. Spatial interpolation fills gaps between sensors to map invisible environmental risk across the entire floor.',
  },
  {
    icon: Map,
    title: 'Geospatial Heatmap',
    desc: 'Risk density visualization across facility zones',
    detail: 'Overlays all risk signals onto a live facility map — zones darken as compound risk rises. Drill into any area to see contributing factors, active workers, running machines, and environmental readings in a single geo-referenced view.',
  },
  {
    icon: Eye,
    title: 'CCTV + PPE AI',
    desc: 'Computer vision safety gear compliance detection',
    detail: 'Live CCTV feeds are analysed by a computer vision model trained on industrial environments. It detects missing helmets, vests, gloves, and safety boots in real time — flagging violations the moment they occur, without human review.',
  },
  {
    icon: FileText,
    title: 'Permit Intelligence',
    desc: 'AI-validated digital permit-to-work system',
    detail: 'Replaces paper permits with AI-assisted digital workflows. The system cross-checks every permit against live conditions — if gas levels spike in a hot-work zone, permits for that area are automatically flagged or suspended.',
  },
  {
    icon: TrendingUp,
    title: 'Crystal Ball',
    desc: 'AI incident prediction with confidence scoring',
    detail: 'Uses historical incident data, near-miss patterns, and current compound risk trajectories to forecast the probability of an incident in the next 1, 4, and 24 hours. Confidence scores help teams prioritise where to act first.',
  },
  {
    icon: Clock,
    title: 'Time Machine',
    desc: 'Incident replay & historical event scrubbing',
    detail: 'Replay any moment in facility history with full fidelity: every sensor reading, alert, permit state, and worker location is time-indexed. Use it for incident investigation, compliance audits, or training — without disturbing live operations.',
  },
  {
    icon: GitBranch,
    title: 'Domino Simulator',
    desc: 'Cascading failure chain modeling & intervention',
    detail: 'Models how one failure propagates through interconnected systems. If Machine M-07 overheats near a gas line, the simulator traces every downstream effect — letting engineers test interventions before a real emergency unfolds.',
  },
  {
    icon: AlertTriangle,
    title: 'Emergency Response',
    desc: 'Automated protocol orchestration & evacuation',
    detail: 'When a critical threshold is crossed, the platform auto-triggers the correct response protocol: zone evacuation routes, emergency contact notifications, permit lockdowns, and equipment shutdowns — all within seconds, without manual steps.',
  },
  {
    icon: MessageSquare,
    title: 'Safety GPT',
    desc: 'Conversational AI safety assistant',
    detail: 'A context-aware AI assistant trained on your facility\'s data, incident history, and safety standards. Ask it anything — "What caused the last gas spike in Zone C?" or "Show me all open hot-work permits near active machines" — and get instant, grounded answers.',
  },
];

const BENEFITS = [
  { stat: '73%', label: 'Reduction in reportable incidents', color: 'text-blue-600',    bg: 'bg-blue-50',    border: 'border-blue-100' },
  { stat: '94%', label: 'AI prediction accuracy',           color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
  { stat: '41%', label: 'Faster emergency response',        color: 'text-orange-600',  bg: 'bg-orange-50',  border: 'border-orange-100' },
  { stat: '2.8×',label: 'ROI in first year',                color: 'text-purple-600',  bg: 'bg-purple-50',  border: 'border-purple-100' },
];

const PROBLEMS = [
  { icon: AlertTriangle, title: 'Reactive Safety',    desc: 'Systems alert after an incident — by then, damage is done.',                  color: 'text-red-500',    bg: 'bg-red-50',    border: 'border-red-100' },
  { icon: Layers,        title: 'Siloed Data',        desc: 'Gas sensors, CCTV, permits and machines have no shared view.',                  color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-100' },
  { icon: XCircle,       title: 'Manual Compliance',  desc: 'Paper-based permits are slow, error-prone, and impossible to audit live.',      color: 'text-amber-500',  bg: 'bg-amber-50',  border: 'border-amber-100' },
  { icon: Activity,      title: 'No Prediction',      desc: 'Existing tools show what happened — they cannot forecast what is next.',        color: 'text-slate-400',  bg: 'bg-slate-50',  border: 'border-slate-200' },
];

interface LandingProps { onEnter: () => void; }

// ── Feature modal ────────────────────────────────────────────────────────────
interface FeatureType {
  icon: React.ElementType;
  title: string;
  desc: string;
  tag?: string;
  detail: string;
}

function FeatureModal({ feature, onClose }: { feature: FeatureType; onClose: () => void }) {
  const Icon = feature.icon;

  // close on backdrop click or Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      style={{ background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-7 fade-up"
        onClick={e => e.stopPropagation()}
      >
        {/* close btn */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <X size={14} className="text-slate-500" />
        </button>

        {/* icon + tag */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-slate-900 border border-slate-800">
            <Icon size={20} className="text-white" />
          </div>
          {feature.tag && (
            <span className="text-[9px] font-bold px-2 py-1 rounded-md bg-amber-50 text-amber-600 border border-amber-200">
              {feature.tag}
            </span>
          )}
        </div>

        <h3 className="text-[20px] font-bold text-slate-900 mb-2">{feature.title}</h3>
        <p className="text-[13px] text-slate-400 font-medium mb-4">{feature.desc}</p>
        <div className="h-px bg-slate-100 mb-4" />
        <p className="text-[14px] text-slate-600 leading-relaxed">{feature.detail}</p>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded-xl text-[13px] font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

export default function Landing({ onEnter }: LandingProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState<FeatureType | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeFeature || mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeFeature, mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* ── Feature Modal ── */}
      {activeFeature && (
        <FeatureModal feature={activeFeature} onClose={() => setActiveFeature(null)} />
      )}

      {/* ── Nav ── */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}
        style={scrolled ? { borderBottom: '1px solid #e2e8f0' } : {}}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-slate-900">
              <Shield size={15} className="text-white" />
            </div>
            <div>
              <p className="text-[14px] font-black text-slate-900 leading-none tracking-tight">Vigil</p>
              <p className="text-[9px] text-slate-400 font-medium">Industrial Safety Intelligence</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="text-[13px] text-slate-500 hover:text-slate-800 transition-colors font-medium">{label}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onEnter}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors border border-slate-800">
              Launch <span className="hidden sm:inline">Dashboard</span> <ArrowRight size={14} />
            </button>
            <button onClick={() => setMobileOpen(v => !v)} className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white">
              {mobileOpen ? <X size={14} className="text-slate-600" /> : <Menu size={14} className="text-slate-600" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-3 space-y-1">
            {NAV_LINKS.map(({ id, label }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-slate-50">{label}</button>
            ))}
            <button onClick={onEnter} className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-[13px] font-semibold text-white bg-slate-900">
              Launch Dashboard <ArrowRight size={14} />
            </button>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 hero-grid opacity-70" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full"
            style={{ background:'radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 inset-x-0 h-32"
            style={{ background:'linear-gradient(to top, white, transparent)' }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center text-center w-full fade-up">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-7 bg-slate-100 border border-slate-200">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-emerald-500 pulse-ring opacity-60" />
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[11px] text-slate-600 font-semibold">AI-Powered Industrial Safety Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-[44px] sm:text-[56px] md:text-[64px] font-bold tracking-tight leading-[1.04] text-slate-900 mb-6">
            Safety that sees<br />
            <span className="text-gradient-warm">before it happens.</span>
          </h1>

          <p className="text-[16px] sm:text-[18px] text-slate-500 leading-relaxed max-w-2xl mb-10">
            The first platform to fuse IoT sensors, computer vision, and predictive AI
            into a single safety brain — detecting compound risks hours before they become incidents.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-10 w-full sm:w-auto">
            <button onClick={onEnter}
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-lg text-[14px] font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all hover:gap-3">
              Open Live Demo <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollTo('features')}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-lg text-[14px] font-semibold text-slate-700 border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all">
              See All Modules
            </button>
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-10">
            {['No setup required', 'Live demo data', '12 safety modules'].map(t => (
              <div key={t} className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <span className="text-[12px] text-slate-500">{t}</span>
              </div>
            ))}
          </div>

          {/* Industry tags */}
          <div className="pt-6 border-t border-slate-100 w-full flex flex-col items-center">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-3">Built for high-risk industries</p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {['Manufacturing', 'Oil & Gas', 'Chemical', 'Construction'].map(t => (
                <span key={t} className="px-3 py-1 rounded-full text-[11px] font-medium text-slate-500 bg-slate-100 border border-slate-200">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      <section id="problem" className="py-20 sm:py-24 px-4 sm:px-6 bg-slate-50" style={{ borderTop:'1px solid #e2e8f0' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mb-3">The Problem</p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-slate-900 tracking-tight max-w-2xl mx-auto">
              Industrial safety hasn't changed in 30 years.
            </h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-[14px] sm:text-[15px]">
              Factories still rely on isolated sensors, paper permits, and post-incident reports.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROBLEMS.map(({ icon: Icon, title, desc, color, bg, border }) => (
              <div key={title} className={`${bg} border ${border} rounded-2xl p-5 hover:shadow-md transition-all cursor-default`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-white border ${border} shadow-sm`}>
                  <Icon size={17} className={color} />
                </div>
                <h3 className="text-[14px] font-bold text-slate-800 mb-2">{title}</h3>
                <p className="text-[12px] text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section id="about" className="py-20 sm:py-24 px-4 sm:px-6 bg-white" style={{ borderTop:'1px solid #e2e8f0' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-3">About Vigil</p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-slate-900 tracking-tight">
              Who We Are
            </h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-[14px] sm:text-[15px]">
              A team of engineers, data scientists, and safety experts building the future of industrial protection.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: Shield, title:'Our Mission', desc:'To eliminate industrial accidents through predictive intelligence — making every worker clock home safe, every single day.' },
              { icon: Activity, title:'Our Approach', desc:'We fuse hardware sensor networks with deep learning models deployed on edge devices, processing millions of data points per second to catch threats before visible.' },
              { icon: Globe, title:'Our Promise', desc:'No safety incident is inevitable. We partner with operations teams until compound risk is measurable, manageable, and eventually eliminated from the facility.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-slate-200 mb-4 shadow-sm">
                  <Icon size={18} className="text-blue-600" />
                </div>
                <h3 className="text-[14px] font-bold text-slate-800 mb-2">{title}</h3>
                <p className="text-[12px] text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-20 sm:py-24 px-4 sm:px-6 bg-white" style={{ borderTop:'1px solid #e2e8f0' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="text-[11px] font-bold text-blue-600 uppercase tracking-widest mb-3">Platform Modules</p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-slate-900 tracking-tight">12 integrated safety modules</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-[14px] sm:text-[15px]">
              Every module shares the same data layer — a threat in one instantly informs all others.
              <br className="hidden sm:block" />
              <span className="text-slate-400 text-[12px]">Click any module to learn more.</span>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <button
                  key={feature.title}
                  className="text-left bg-white border border-slate-200 rounded-2xl p-4 hover:border-slate-300 hover:shadow-md transition-all group cursor-pointer"
                  onClick={() => setActiveFeature(feature)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-50 border border-slate-200 group-hover:bg-slate-900 group-hover:border-slate-900 transition-all">
                      <Icon size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                    </div>
                    {feature.tag && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-600 border border-amber-200">{feature.tag}</span>
                    )}
                  </div>
                  <p className="text-[13px] font-semibold text-slate-800 mb-1 group-hover:text-slate-900 transition-colors">{feature.title}</p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{feature.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Benefits ── */}
      <section id="benefits" className="py-20 sm:py-24 px-4 sm:px-6 bg-slate-50" style={{ borderTop:'1px solid #e2e8f0' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest mb-3">Proven Results</p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-slate-900 tracking-tight">
              Measurable outcomes from plants running Vigil.
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-12 sm:mb-14">
            {BENEFITS.map(({ stat, label, color, bg, border }) => (
              <div key={label} className={`${bg} border ${border} rounded-2xl p-5 sm:p-6 text-center hover:shadow-md transition-all`}>
                <p className={`text-[38px] sm:text-[48px] font-bold ${color}`}>{stat}</p>
                <p className="text-[12px] sm:text-[13px] font-semibold text-slate-700 mt-3">{label}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {[
              { icon: Building2, title:'Manufacturing Plants', desc:'Heavy machinery, hazardous materials, shift workers' },
              { icon: Cpu,       title:'Oil & Gas / Chemical', desc:'High-risk confined spaces, flammable environments' },
              { icon: Layers,    title:'Construction Sites',   desc:'Dynamic work zones, permit-heavy operations' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-slate-200 rounded-2xl p-5 flex items-start gap-4 hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-slate-50 border border-slate-200 shrink-0">
                  <Icon size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-slate-800">{title}</p>
                  <p className="text-[12px] text-slate-400 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 bg-white" style={{ borderTop:'1px solid #e2e8f0' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-10 flex-wrap">
            {[Lock, Globe, BarChart3, Shield].map((Icon, i) => (
              <div key={i} className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center bg-blue-50 border border-blue-100">
                <Icon size={18} className="text-blue-500" />
              </div>
            ))}
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 bg-emerald-50 border border-emerald-100">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full blink" />
            <span className="text-[11px] text-emerald-700 font-semibold">Demo environment ready · no login required</span>
          </div>
          <h2 className="text-[36px] sm:text-[48px] font-bold text-slate-900 tracking-tight mb-5">
            Stop recording accidents.<br />
            <span className="text-gradient-warm">Start preventing them.</span>
          </h2>
          <p className="text-[15px] sm:text-[16px] text-slate-400 max-w-xl mx-auto mb-8">
            Explore the full interactive dashboard with live simulated data across all 12 modules.
          </p>
          <button onClick={onEnter}
            className="group inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg text-[14px] sm:text-[15px] font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-all hover:gap-3">
            Open Live Demo <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-4 sm:px-6 bg-slate-50" style={{ borderTop:'1px solid #e2e8f0' }}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-900">
              <Shield size={13} className="text-white" />
            </div>
            <span className="text-[14px] font-black text-slate-900 tracking-tight">Vigil</span>
            <span className="text-[11px] text-slate-400 ml-1">Industrial Safety Intelligence</span>
          </div>
          <p className="text-[11px] text-slate-400">Built for safer industrial operations.</p>
        </div>
      </footer>
    </div>
  );
}
