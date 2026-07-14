import { useState, useEffect } from 'react';
import { AlertTriangle, Users, Cpu, Zap, Activity, ArrowUpRight, ArrowDownRight, ChevronRight } from 'lucide-react';

const ALERTS = [
  { time: '09:42', zone: 'Zone B-3',    msg: 'Gas level critical — MQ2 reading 850ppm',   level: 'critical' },
  { time: '09:38', zone: 'Zone A-1',    msg: 'Worker PPE violation detected by CCTV',      level: 'high' },
  { time: '09:31', zone: 'Machine 07',  msg: 'Vibration anomaly — failure risk 74%',       level: 'high' },
  { time: '09:20', zone: 'Zone C-2',    msg: 'Temperature elevated — 68°C at threshold',   level: 'medium' },
  { time: '09:05', zone: 'Entry Gate',  msg: 'Unauthorized entry detected',                level: 'medium' },
];

const STATS = [
  { label:'Active Workers', value:142, delta:'+3',  up:true,  icon:Users,    color:'#2563eb', bgC:'bg-blue-50',   bdr:'border-blue-100',   spark:[120,125,132,128,138,140,142] },
  { label:'Compound Risk',  value:74,  delta:'+12', up:true,  icon:Zap,      color:'#ea580c', bgC:'bg-orange-50', bdr:'border-orange-100', spark:[52,55,58,60,65,70,74], suffix:'/100' },
  { label:'Active Permits', value:8,   delta:'-1',  up:false, icon:Activity, color:'#059669', bgC:'bg-emerald-50',bdr:'border-emerald-100',spark:[9,9,10,8,9,8,8] },
  { label:'Machine Health', value:81,  delta:'-5',  up:false, icon:Cpu,      color:'#0891b2', bgC:'bg-cyan-50',   bdr:'border-cyan-100',   spark:[90,88,86,85,84,83,81], suffix:'%' },
];

const SENSORS = [
  { label:'Gas (MQ2)',     value:850,  unit:'ppm', pct:85, status:'critical' },
  { label:'Temp (DHT22)', value:67,   unit:'°C',  pct:75, status:'high' },
  { label:'Humidity',     value:42,   unit:'%',   pct:42, status:'safe' },
  { label:'Smoke Density',value:0.18, unit:'V',   pct:45, status:'medium' },
];

const FORECAST = [
  {h:'10:00',risk:72},{h:'12:00',risk:85},{h:'14:00',risk:61},
  {h:'16:00',risk:48},{h:'18:00',risk:32},{h:'20:00',risk:28},
  {h:'22:00',risk:20},{h:'00:00',risk:15},
];

const ZONE_RISKS: Record<string,string> = {
  'A-1':'medium','A-2':'safe','A-3':'safe',
  'B-1':'high',  'B-2':'medium','B-3':'critical',
  'C-1':'safe',  'C-2':'medium','C-3':'safe',
};

const lText:Record<string,string>  = { critical:'text-red-600',    high:'text-orange-600',   medium:'text-amber-600',   safe:'text-emerald-600' };
const lBg:Record<string,string>    = { critical:'bg-red-50',       high:'bg-orange-50',       medium:'bg-amber-50',      safe:'bg-emerald-50' };
const lBdr:Record<string,string>   = { critical:'border-red-200',  high:'border-orange-200',  medium:'border-amber-200', safe:'border-emerald-200' };
const lBar:Record<string,string>   = { critical:'#ef4444',         high:'#f97316',             medium:'#f59e0b',          safe:'#10b981' };

function Counter({ to }: { to: number }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const steps=40; const step=to/steps; let cur=0;
    const id = setInterval(() => { cur+=step; if(cur>=to){setVal(to);clearInterval(id);}else setVal(Math.round(cur)); }, 900/steps);
    return () => clearInterval(id);
  }, [to]);
  return <>{val}</>;
}

function Spark({ data, color }: { data:number[]; color:string }) {
  const max=Math.max(...data); const min=Math.min(...data);
  const W=80; const H=28;
  const pts = data.map((v,i) => `${(i/(data.length-1))*W},${H-((v-min)/((max-min)||1))*H}`).join(' ');
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={`${pts} ${W},${H} 0,${H}`} fill={`url(#sg-${color.replace('#','')})`} stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={(data.length-1)/(data.length-1)*W} cy={H-((data[data.length-1]-min)/((max-min)||1))*H} r="2.5" fill={color} />
    </svg>
  );
}

function ForecastChart() {
  const W=600; const H=80; const pL=8; const pR=8; const pT=12; const pB=0;
  const iW=W-pL-pR; const iH=H-pT-pB;
  const pts = FORECAST.map((f,i) => ({ x: pL+(i/(FORECAST.length-1))*iW, y: pT+iH-(f.risk/100)*iH, ...f }));
  const pathD = pts.map((p,i) => `${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${pathD} L ${pts[pts.length-1].x} ${pT+iH} L ${pts[0].x} ${pT+iH} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{height:80}}>
      <defs>
        <linearGradient id="fc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[25,50,75].map(v => {
        const y=pT+iH-(v/100)*iH;
        return <line key={v} x1={pL} y1={y} x2={W-pR} y2={y} stroke="#f1f5f9" strokeWidth="1" />;
      })}
      <path d={areaD} fill="url(#fc-fill)" />
      <path d={pathD} fill="none" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p,i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill={p.risk>=80?'#ef4444':p.risk>=60?'#f97316':p.risk>=40?'#f59e0b':'#10b981'}
          stroke="white" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export default function Dashboard() {
  const timeStr = new Date().toTimeString().slice(0,8);
  return (
    <div className="space-y-5 fade-up">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="section-header">Facility Overview</h1>
          <p className="section-sub">Real-time safety status · Plant A, Mumbai</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-sm">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          <span className="mono text-[11px] text-slate-500">{timeStr}</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {STATS.map(({ label, value, suffix, delta, up, icon: Icon, color, bgC, bdr, spark }) => (
          <div key={label} className={`card-glow p-4 relative overflow-hidden group cursor-default`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${bgC} border ${bdr}`}>
                <Icon size={14} style={{ color }} />
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-semibold ${up ? 'text-red-500' : 'text-emerald-600'}`}>
                {up ? <ArrowUpRight size={11}/> : <ArrowDownRight size={11}/>} {delta}
              </div>
            </div>
            <p className="label mb-1">{label}</p>
            <div className="flex items-end gap-1.5">
              <span className="text-[28px] font-bold leading-none" style={{ color }}>
                <Counter to={value} />
              </span>
              {suffix && <span className="text-sm text-slate-400 mb-0.5">{suffix}</span>}
            </div>
            <div className="mt-2"><Spark data={spark} color={color} /></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-4">
        {/* Live alerts */}
        <div className="card-glow col-span-3 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <p className="text-[13px] font-semibold text-slate-800">Live Alerts</p>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-red-50 border border-red-200">
                <div className="w-1 h-1 bg-red-500 rounded-full blink" />
                <span className="text-[10px] text-red-600 font-medium">Live</span>
              </div>
            </div>
            <button className="btn-ghost text-[11px]">View all <ChevronRight size={11}/></button>
          </div>
          <div className="space-y-2">
            {ALERTS.map((a,i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${lBg[a.level]} ${lBdr[a.level]}`}>
                <div className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 bg-white border ${lBdr[a.level]}`}>
                  <AlertTriangle size={11} className={lText[a.level]} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-slate-700 truncate">{a.msg}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{a.zone} · {a.time}</p>
                </div>
                <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md border ${lBg[a.level]} ${lText[a.level]} ${lBdr[a.level]}`}>{a.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sensors + zone map */}
        <div className="card-glow col-span-2 p-4 space-y-4">
          <p className="text-[13px] font-semibold text-slate-800">Sensor Readings</p>
          <div className="space-y-3">
            {SENSORS.map(({ label, value, unit, pct, status }) => (
              <div key={label} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">{label}</span>
                  <span className={`mono text-[11px] font-semibold ${lText[status]}`}>{value} {unit}</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden bg-slate-100">
                  <div className="h-1.5 rounded-full transition-all duration-700 wave-enter"
                    style={{ width:`${pct}%`, background: lBar[status] }} />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100">
            <p className="label mb-2.5">Zone Risk Map</p>
            <div className="grid grid-cols-3 gap-1.5">
              {Object.entries(ZONE_RISKS).map(([zone, risk]) => (
                <div key={zone}
                  className={`rounded-lg p-2 flex flex-col items-center gap-1 ${lBg[risk]} border ${lBdr[risk]}`}>
                  <span className="text-[11px] font-bold text-slate-700">{zone}</span>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: lBar[risk] }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Forecast */}
      <div className="card-glow p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-800">Safety Risk Forecast</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Next 14 hours — AI prediction</p>
          </div>
          <div className="flex items-center gap-4 text-[10px] text-slate-400">
            {[['#ef4444','Critical'],['#f97316','High'],['#f59e0b','Medium'],['#10b981','Safe']].map(([c,l]) => (
              <span key={l} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm inline-block" style={{ background:c }} />{l}
              </span>
            ))}
          </div>
        </div>
        <ForecastChart />
        <div className="grid grid-cols-8 gap-2 mt-2">
          {FORECAST.map(({ h, risk }) => (
            <div key={h} className="text-center">
              <p className="text-[10px] font-semibold"
                style={{ color: risk>=80?'#ef4444':risk>=60?'#f97316':risk>=40?'#f59e0b':'#10b981' }}>{risk}</p>
              <p className="text-[9px] text-slate-400 mt-0.5">{h}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
