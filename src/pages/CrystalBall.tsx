import { useState } from 'react';
import { TrendingUp, AlertTriangle, Sparkles, ArrowUpRight, ArrowDownRight, Minus, Brain } from 'lucide-react';

const PREDICTIONS = [
  {time:'Within 2h', event:'Gas threshold breach in Zone B-3',     confidence:87,severity:'critical',trend:'up'},
  {time:'Within 6h', event:'Machine M-07 hydraulic failure',        confidence:74,severity:'high',   trend:'up'},
  {time:'Within 12h',event:'Worker fatigue incident — Arjun K.',    confidence:61,severity:'high',   trend:'up'},
  {time:'Within 24h',event:'PPE compliance drop at shift change',   confidence:52,severity:'medium', trend:'flat'},
  {time:'Within 48h',event:'Permit PTW-0418 violation risk',        confidence:38,severity:'medium', trend:'down'},
];
const FACTORS = [
  {factor:'Gas concentration trend',     weight:28,color:'#dc2626'},
  {factor:'Machine vibration anomaly',   weight:22,color:'#ea580c'},
  {factor:'Worker fatigue accumulation', weight:19,color:'#d97706'},
  {factor:'PPE compliance decline',      weight:16,color:'#059669'},
  {factor:'Permit expiry proximity',     weight:15,color:'#7c3aed'},
];
const LC:Record<string,string> = {critical:'#dc2626',high:'#ea580c',medium:'#d97706',low:'#059669'};
const LBg:Record<string,string>= {critical:'bg-red-50',high:'bg-orange-50',medium:'bg-amber-50',low:'bg-emerald-50'};
const LBdr:Record<string,string>={critical:'border-red-200',high:'border-orange-200',medium:'border-amber-200',low:'border-emerald-200'};

function ConfidenceArc({value,severity}:{value:number;severity:string}) {
  const col=LC[severity]||'#059669'; const R=18; const cx=22; const cy=22;
  const arc=2*Math.PI*R*(value/100);
  return (<svg width={44} height={44} viewBox="0 0 44 44">
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#f1f5f9" strokeWidth="3.5"/>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke={col} strokeWidth="3.5"
      strokeLinecap="round" strokeDasharray={`${arc} ${2*Math.PI*R}`}
      transform={`rotate(-90 ${cx} ${cy})`} style={{filter:`drop-shadow(0 0 2px ${col}60)`}}/>
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fill={col}
      fontSize="9" fontWeight="700" style={{fontFamily:'Inter'}}>{value}%</text>
  </svg>);
}

function ConfidenceChart() {
  const W=500; const H=100; const pL=32; const pR=12; const pT=10; const pB=24;
  const iW=W-pL-pR; const iH=H-pT-pB;
  const vals=[87,74,61,52,38];
  return (<svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{height:100}}>
    <defs><linearGradient id="cf-fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.12"/><stop offset="100%" stopColor="#7c3aed" stopOpacity="0"/>
    </linearGradient></defs>
    {[25,50,75,100].map(v=>{const y=pT+iH-(v/100)*iH;return(<g key={v}>
      <line x1={pL} y1={y} x2={W-pR} y2={y} stroke="#f1f5f9" strokeWidth="1"/>
      <text x={pL-4} y={y+3} textAnchor="end" fill="#94a3b8" fontSize="7">{v}</text>
    </g>);})}
    <path d={`M ${pL} ${pT+iH-(87/100)*iH} L ${pL+iW*0.25} ${pT+iH-(74/100)*iH} L ${pL+iW*0.5} ${pT+iH-(61/100)*iH} L ${pL+iW*0.75} ${pT+iH-(52/100)*iH} L ${pL+iW} ${pT+iH-(38/100)*iH} L ${pL+iW} ${pT+iH} L ${pL} ${pT+iH} Z`} fill="url(#cf-fill)"/>
    <path d={`M ${pL} ${pT+iH-(87/100)*iH} L ${pL+iW*0.25} ${pT+iH-(74/100)*iH} L ${pL+iW*0.5} ${pT+iH-(61/100)*iH} L ${pL+iW*0.75} ${pT+iH-(52/100)*iH} L ${pL+iW} ${pT+iH-(38/100)*iH}`} fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    {vals.map((v,i)=>(<circle key={i} cx={pL+(i/4)*iW} cy={pT+iH-(v/100)*iH} r="3.5" fill={LC[PREDICTIONS[i].severity]} stroke="white" strokeWidth="1.5"/>))}
    {PREDICTIONS.map((p,i)=>(<text key={i} x={pL+(i/4)*iW} y={H-4} textAnchor="middle" fill="#94a3b8" fontSize="7">{p.time}</text>))}
  </svg>);
}

export default function CrystalBall() {
  const [expanded, setExpanded] = useState<number|null>(0);
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-purple-50 border border-purple-200"><TrendingUp size={14} className="text-purple-600"/></div>
          <h1 className="section-header">Accident Crystal Ball</h1>
        </div>
        <p className="section-sub ml-9">AI incident prediction — trained on 2.4M industrial events</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {[{label:'Active Predictions',value:PREDICTIONS.length.toString(),color:'text-purple-600',bg:'bg-purple-50',bdr:'border-purple-100',sub:'2 high priority'},
          {label:'Model Accuracy',value:'94.2%',color:'text-emerald-600',bg:'bg-emerald-50',bdr:'border-emerald-100',sub:'+1.4% this week'},
          {label:'Prevented (30d)',value:'17',color:'text-blue-600',bg:'bg-blue-50',bdr:'border-blue-100',sub:'incidents avoided'},
          {label:'False Positive Rate',value:'3.1%',color:'text-amber-600',bg:'bg-amber-50',bdr:'border-amber-100',sub:'↓ improving'}].map(({label,value,color,bg,bdr,sub})=>(
          <div key={label} className={`card-glow p-4 ${bg} border ${bdr}`}>
            <p className="label">{label}</p><p className={`text-[26px] font-bold mt-1.5 ${color}`}>{value}</p><p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>
      <div className="card-glow p-4">
        <div className="flex items-center gap-2 mb-3"><Brain size={13} className="text-purple-500"/><p className="text-[13px] font-semibold text-slate-800">Prediction Confidence Decay</p></div>
        <ConfidenceChart/>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="card-glow col-span-2 p-4">
          <div className="flex items-center gap-2 mb-4"><Sparkles size={13} className="text-purple-500"/><p className="text-[13px] font-semibold text-slate-800">Prediction Timeline</p></div>
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-slate-200"/>
            {PREDICTIONS.map((p,i)=>{
              const isOpen=expanded===i; const col=LC[p.severity];
              return(<div key={i} className="relative mb-3 last:mb-0">
                <div className="absolute -left-[18px] top-3 w-3 h-3 rounded-full border-2 border-white shadow-sm" style={{background:col}}/>
                <button className={`w-full text-left p-3.5 rounded-xl transition-all border ${isOpen?`${LBg[p.severity]} ${LBdr[p.severity]}`:'bg-white border-slate-200 hover:border-slate-300'}`}
                  onClick={()=>setExpanded(isOpen?null:i)}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-[12px] font-semibold text-slate-800">{p.event}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{p.time}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {p.trend==='up'&&<ArrowUpRight size={11} className="text-red-500"/>}
                      {p.trend==='down'&&<ArrowDownRight size={11} className="text-emerald-500"/>}
                      {p.trend==='flat'&&<Minus size={11} className="text-slate-400"/>}
                      <ConfidenceArc value={p.confidence} severity={p.severity}/>
                    </div>
                  </div>
                  <div className="mt-2.5 h-1.5 rounded-full overflow-hidden bg-slate-100">
                    <div className="h-1.5 rounded-full" style={{width:`${p.confidence}%`,background:col}}/>
                  </div>
                </button>
              </div>);
            })}
          </div>
        </div>
        <div className="space-y-4">
          <div className="card-glow p-4">
            <p className="text-[13px] font-semibold text-slate-800 mb-3">Model Feature Weights</p>
            <div className="space-y-3">
              {FACTORS.map(({factor,weight,color})=>(
                <div key={factor}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] text-slate-500 truncate mr-2">{factor}</span>
                    <span className="text-[10px] font-bold shrink-0" style={{color}}>{weight}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden bg-slate-100">
                    <div className="h-1.5 rounded-full" style={{width:`${weight*3.2}%`,background:color}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card-glow p-4">
            <p className="text-[13px] font-semibold text-slate-800 mb-3">Model Performance</p>
            <div className="grid grid-cols-2 gap-2">
              {[{label:'Precision',value:'96.1%',color:'text-emerald-600'},{label:'Recall',value:'91.8%',color:'text-blue-600'},{label:'F1 Score',value:'93.9%',color:'text-purple-600'},{label:'Training',value:'2.4M',color:'text-slate-700'}].map(({label,value,color})=>(
                <div key={label} className="p-2.5 rounded-xl text-center bg-slate-50 border border-slate-200">
                  <p className="text-[9px] text-slate-400">{label}</p>
                  <p className={`text-[14px] font-bold mt-0.5 ${color}`}>{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2.5 rounded-xl flex items-center gap-2 bg-purple-50 border border-purple-200">
              <AlertTriangle size={11} className="text-purple-500 shrink-0"/>
              <span className="text-[10px] text-purple-600">Retrained daily on live sensor data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
