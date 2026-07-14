import { useState, useEffect } from 'react';
import { Zap, AlertTriangle, Layers, TrendingUp, ChevronRight, Activity } from 'lucide-react';

type RiskLevel = 'critical'|'high'|'medium'|'low';

const RISK_FACTORS = [
  { id:'gas',     name:'Gas Concentration',  value:850,  threshold:1000, unit:'ppm',   weight:0.25 },
  { id:'ppe',     name:'PPE Compliance',      value:62,   threshold:100,  unit:'%',     weight:0.20 },
  { id:'machine', name:'Machine Vibration',   value:7.4,  threshold:10,   unit:'mm/s',  weight:0.20 },
  { id:'human',   name:'Worker Fatigue',       value:68,   threshold:100,  unit:'idx',   weight:0.15 },
  { id:'env',     name:'Ambient Temperature', value:67,   threshold:80,   unit:'°C',    weight:0.10 },
  { id:'permit',  name:'Permit Violations',   value:3,    threshold:5,    unit:'count', weight:0.10 },
];

const SCENARIOS = [
  { id:1, title:'Gas + Ignition + No PPE',       factors:['gas','machine','ppe'],    probability:87, severity:'Catastrophic', impact:'Explosion / Fire', status:'critical' as RiskLevel, desc:'Elevated gas with mechanical sparks and missing PPE creates a compound ignition hazard.' },
  { id:2, title:'Fatigue + Machine + Confined',  factors:['human','machine','permit'],probability:64, severity:'Major',        impact:'Crush Injury',     status:'high'     as RiskLevel, desc:'Fatigued operators near vibrating machinery in confined space increases crush risk.' },
  { id:3, title:'High Temp + Gas + PPE Gap',     factors:['env','gas','ppe'],         probability:41, severity:'Moderate',     impact:'Toxic Exposure',  status:'medium'   as RiskLevel, desc:'Elevated temperature accelerates gas vaporisation with insufficient respiratory protection.' },
];

const LC: Record<RiskLevel,string> = { critical:'#dc2626', high:'#ea580c', medium:'#d97706', low:'#059669' };
const LBg: Record<RiskLevel,string>  = { critical:'bg-red-50',    high:'bg-orange-50',  medium:'bg-amber-50',  low:'bg-emerald-50' };
const LBdr: Record<RiskLevel,string> = { critical:'border-red-200', high:'border-orange-200', medium:'border-amber-200', low:'border-emerald-200' };
const LTxt: Record<RiskLevel,string> = { critical:'text-red-600',  high:'text-orange-600', medium:'text-amber-600', low:'text-emerald-600' };

const levelFromVal = (v:number, t:number): RiskLevel => {
  const r=v/t; if(r>=0.8)return 'critical'; if(r>=0.6)return 'high'; if(r>=0.4)return 'medium'; return 'low';
};

function RiskGauge({ score, level }: { score:number; level:RiskLevel }) {
  const [displayed, setDisplayed] = useState(0);
  const R=70; const cx=90; const cy=90;
  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1200;
    const animate = (now: number) => {
      const t = Math.min((now-start)/duration, 1);
      const ease = 1-Math.pow(1-t,3);
      setDisplayed(Math.round(ease*score));
      if(t<1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [score]);
  const col = LC[level];
  const startAngle = -225*(Math.PI/180);
  const endAngle = startAngle+(displayed/100)*(270*Math.PI/180);
  const x1=cx+R*Math.cos(startAngle); const y1=cy+R*Math.sin(startAngle);
  const x2=cx+R*Math.cos(endAngle);   const y2=cy+R*Math.sin(endAngle);
  const large=(displayed/100)*270>180?1:0;
  return (
    <div className="flex flex-col items-center">
      <svg width={180} height={160} viewBox="0 0 180 160">
        <path d={`M ${cx+R*Math.cos(-225*Math.PI/180)} ${cy+R*Math.sin(-225*Math.PI/180)} A ${R} ${R} 0 1 1 ${cx+R*Math.cos(45*Math.PI/180)} ${cy+R*Math.sin(45*Math.PI/180)}`}
          fill="none" stroke="#f1f5f9" strokeWidth="10" strokeLinecap="round" />
        {displayed>0 && (
          <path d={`M ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2}`}
            fill="none" stroke={col} strokeWidth="10" strokeLinecap="round"
            style={{ filter:`drop-shadow(0 0 6px ${col}50)`, transition:'stroke 0.4s' }} />
        )}
        {[0,25,50,75,100].map(v => {
          const a=(-225+(v/100)*270)*Math.PI/180;
          return <line key={v} x1={cx+(R-14)*Math.cos(a)} y1={cy+(R-14)*Math.sin(a)} x2={cx+(R-8)*Math.cos(a)} y2={cy+(R-8)*Math.sin(a)}
            stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />;
        })}
        <text x={cx} y={cy-4} textAnchor="middle" fill={col} fontSize="36" fontWeight="700" style={{fontFamily:'Inter'}}>{displayed}</text>
        <text x={cx} y={cy+16} textAnchor="middle" fill="#94a3b8" fontSize="11" style={{fontFamily:'Inter'}}>/100</text>
      </svg>
      <div className={`px-3 py-1 rounded-full text-[11px] font-bold border ${LBg[level]} ${LTxt[level]} ${LBdr[level]}`}>
        {level==='critical'?'CRITICAL — ACT NOW':level==='high'?'HIGH — MONITOR':level==='medium'?'MEDIUM — CAUTION':'LOW — NORMAL'}
      </div>
    </div>
  );
}

function CorrelationChart() {
  const series = [
    { label:'Gas',     color:'#dc2626', data:[20,35,50,45,60,75,85,90,88] },
    { label:'Machine', color:'#ea580c', data:[10,15,25,35,45,55,68,74,72] },
    { label:'PPE',     color:'#d97706', data:[80,75,70,68,65,64,62,62,62] },
    { label:'Fatigue', color:'#059669', data:[15,20,30,35,42,50,58,65,68] },
  ];
  const labels=['08:00','08:15','08:30','08:45','09:00','09:15','09:30','09:45','10:00'];
  const W=560; const H=140; const pL=28; const pR=12; const pT=10; const pB=22;
  const iW=W-pL-pR; const iH=H-pT-pB;
  const toPath=(data:number[])=>data.map((v,i)=>`${i===0?'M':'L'} ${pL+(i/(data.length-1))*iW} ${pT+iH-(v/100)*iH}`).join(' ');
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{minWidth:400}}>
        <defs>{series.map(s=>(
          <linearGradient key={s.label} id={`ac-${s.label}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={s.color} stopOpacity="0.12"/>
            <stop offset="100%" stopColor={s.color} stopOpacity="0"/>
          </linearGradient>
        ))}</defs>
        {[0,25,50,75,100].map(y=>{
          const yp=pT+iH-(y/100)*iH;
          return(<g key={y}>
            <line x1={pL} y1={yp} x2={W-pR} y2={yp} stroke="#f1f5f9" strokeWidth="1"/>
            <text x={pL-4} y={yp+3} textAnchor="end" fill="#94a3b8" fontSize="8">{y}</text>
          </g>);
        })}
        {series.map(s=>(<path key={`a-${s.label}`} d={`${toPath(s.data)} L ${pL+iW} ${pT+iH} L ${pL} ${pT+iH} Z`} fill={`url(#ac-${s.label})`}/>))}
        {series.map(s=>(<path key={s.label} d={toPath(s.data)} fill="none" stroke={s.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>))}
        {series.map(s=>{const last=s.data[s.data.length-1];return<circle key={`d-${s.label}`} cx={pL+iW} cy={pT+iH-(last/100)*iH} r="3" fill={s.color} stroke="white" strokeWidth="1.5"/>;})}
        {labels.map((l,i)=>(<text key={i} x={pL+(i/(labels.length-1))*iW} y={H-4} textAnchor="middle" fill="#94a3b8" fontSize="8">{l}</text>))}
      </svg>
    </div>
  );
}

export default function RiskEngine() {
  const [selected, setSelected] = useState(SCENARIOS[0]);
  const overallScore = RISK_FACTORS.reduce((s,f)=>s+(f.value/f.threshold)*f.weight*100,0);
  const overallLevel = levelFromVal(overallScore,100);

  return (
    <div className="space-y-5 fade-up">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-amber-50 border border-amber-200">
              <Zap size={14} className="text-amber-600" />
            </div>
            <h1 className="section-header">Compound Risk Detection Engine</h1>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-600 border border-amber-200">CORE</span>
          </div>
          <p className="section-sub ml-9">Multi-factor threat correlation — detects cascading risks before they escalate</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 border border-red-200">
          <Activity size={12} className="text-red-500 blink" />
          <span className="text-[11px] text-red-600 font-semibold">Live Analysis</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className="card-glow col-span-2 p-5 flex flex-col items-center justify-center gap-2">
          <p className="label">Compound Risk Score</p>
          <RiskGauge score={Math.round(overallScore)} level={overallLevel} />
        </div>
        <div className="card-glow col-span-3 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Layers size={13} className="text-slate-400" />
            <p className="text-[13px] font-semibold text-slate-800">Weighted Risk Factors</p>
          </div>
          <div className="space-y-3">
            {RISK_FACTORS.map(f=>{
              const level=levelFromVal(f.value,f.threshold);
              const pct=Math.min((f.value/f.threshold)*100,100);
              const col=LC[level];
              return(
                <div key={f.id} className="flex items-center gap-3">
                  <div className="w-36 shrink-0">
                    <p className="text-[12px] text-slate-700 font-medium">{f.name}</p>
                    <p className="text-[10px] text-slate-400">{(f.weight*100).toFixed(0)}% weight</p>
                  </div>
                  <div className="flex-1 relative h-7 rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                    <div className="absolute inset-y-0 left-0 rounded-lg transition-all duration-700"
                      style={{width:`${pct}%`,background:`linear-gradient(90deg,${col}60,${col})`}} />
                    <div className="absolute inset-0 flex items-center justify-between px-2.5">
                      <span className="text-[10px] font-semibold relative z-10" style={{color:col}}>{f.value} {f.unit}</span>
                      <span className="text-[9px] text-slate-400 relative z-10">/{f.threshold}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold w-16 text-right" style={{color:col}}>{level.toUpperCase()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card-glow col-span-2 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle size={13} className="text-orange-500" />
              <p className="text-[13px] font-semibold text-slate-800">Compound Scenarios Detected</p>
            </div>
            <span className="text-[11px] text-slate-400">{SCENARIOS.length} active threats</span>
          </div>
          <div className="space-y-2">
            {SCENARIOS.map(s=>{
              const isActive=selected.id===s.id; const col=LC[s.status];
              return(
                <button key={s.id} onClick={()=>setSelected(s)}
                  className={`w-full text-left p-3.5 rounded-xl transition-all border ${isActive?`${LBg[s.status]} ${LBdr[s.status]}`:'bg-white border-slate-200 hover:border-slate-300'}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[12px] font-semibold text-slate-800">{s.title}</p>
                    <span className="mono text-lg font-bold" style={{color:col}}>{s.probability}%</span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400">
                    <span>Impact: <span className="text-slate-600">{s.impact}</span></span>
                    <span>Severity: <span className="text-slate-600">{s.severity}</span></span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full overflow-hidden bg-slate-100">
                    <div className="h-1.5 rounded-full transition-all duration-500"
                      style={{width:`${s.probability}%`,background:col}} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`card-glow p-4 ${LBg[selected.status]} border ${LBdr[selected.status]}`}>
          <p className="label mb-3">Scenario Analysis</p>
          <div className="flex items-start gap-2 mb-4">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-white border ${LBdr[selected.status]}`}>
              <AlertTriangle size={14} style={{color:LC[selected.status]}} />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-slate-800">{selected.title}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{selected.desc}</p>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1.5">
                <p className="text-[10px] text-slate-400">Probability</p>
                <span className="mono text-[13px] font-bold" style={{color:LC[selected.status]}}>{selected.probability}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden bg-slate-200">
                <div className="h-2 rounded-full transition-all duration-500"
                  style={{width:`${selected.probability}%`,background:LC[selected.status]}} />
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <p className="text-[10px] text-slate-400 mb-2">Contributing Factors</p>
              <div className="flex flex-wrap gap-1.5">
                {selected.factors.map(fid=>{
                  const f=RISK_FACTORS.find(rf=>rf.id===fid)!;
                  const lv=levelFromVal(f.value,f.threshold);
                  return(<span key={fid} className={`text-[10px] px-2 py-1 rounded-md font-medium bg-white border ${LBdr[lv]} ${LTxt[lv]}`}>{f.name}</span>);
                })}
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <p className="text-[10px] text-slate-400 mb-1">Predicted Impact</p>
              <p className={`text-[12px] font-semibold ${LTxt[selected.status]}`}>{selected.impact}</p>
            </div>
          </div>
          <button className={`w-full mt-4 py-2 rounded-lg text-[11px] font-semibold flex items-center justify-center gap-1 transition-all bg-white border ${LBdr[selected.status]} ${LTxt[selected.status]} hover:opacity-80`}>
            View Mitigation Plan <ChevronRight size={11}/>
          </button>
        </div>
      </div>

      <div className="card-glow p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={13} className="text-slate-400" />
            <p className="text-[13px] font-semibold text-slate-800">Factor Correlation Timeline</p>
          </div>
          <div className="flex items-center gap-4">
            {[['#dc2626','Gas'],['#ea580c','Machine'],['#d97706','PPE'],['#059669','Fatigue']].map(([c,l])=>(
              <span key={l} className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <span className="w-2 h-2 rounded-full inline-block" style={{background:c}} />{l}
              </span>
            ))}
          </div>
        </div>
        <CorrelationChart />
      </div>
    </div>
  );
}
