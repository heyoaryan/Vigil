import { useState, useEffect, useRef } from 'react';
import { Clock, Play, Pause, RotateCcw, FastForward, Rewind, ChevronRight } from 'lucide-react';

const TIMELINE = [
  {time:'08:00',event:'Shift start — 142 workers entered',  risk:20,type:'normal'},
  {time:'08:30',event:'Gas levels rising in Zone B-3',      risk:35,type:'warning'},
  {time:'09:00',event:'PPE violation detected — CAM-01',    risk:45,type:'warning'},
  {time:'09:15',event:'Machine M-07 vibration anomaly',     risk:58,type:'warning'},
  {time:'09:30',event:'Compound risk alert triggered',      risk:74,type:'critical'},
  {time:'09:42',event:'Gas threshold breach — 850ppm',      risk:92,type:'critical'},
  {time:'09:45',event:'Emergency protocol activated',       risk:88,type:'response'},
  {time:'10:00',event:'Zone B-3 evacuated',                 risk:60,type:'response'},
  {time:'10:30',event:'Ventilation normalized gas levels',  risk:35,type:'recovery'},
  {time:'11:00',event:'All-clear — operations resumed',     risk:22,type:'recovery'},
];
const TC:Record<string,string>={normal:'#059669',warning:'#d97706',critical:'#dc2626',response:'#2563eb',recovery:'#059669'};
const TLabel:Record<string,string>={normal:'Normal',warning:'Warning',critical:'Critical',response:'Response',recovery:'Recovery'};

function RiskCurve({position}:{position:number}) {
  const W=600; const H=90; const pL=8; const pR=8; const pT=8; const pB=4;
  const iW=W-pL-pR; const iH=H-pT-pB;
  const pts=TIMELINE.map((t,i)=>({x:pL+(i/(TIMELINE.length-1))*iW,y:pT+iH-(t.risk/100)*iH,...t}));
  const pathD=pts.map((p,i)=>`${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ');
  const areaD=`${pathD} L ${pts[pts.length-1].x} ${pT+iH} L ${pts[0].x} ${pT+iH} Z`;
  const curX=pts[position].x;
  return (<svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{height:90}}>
    <defs>
      <linearGradient id="tm-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.12"/><stop offset="100%" stopColor="#f97316" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id="tm-played" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.1"/><stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
      </linearGradient>
      <clipPath id="tm-clip"><rect x={pL} y={pT} width={curX-pL} height={iH}/></clipPath>
    </defs>
    {[25,50,75].map(v=>{const y=pT+iH-(v/100)*iH;return<line key={v} x1={pL} y1={y} x2={W-pR} y2={y} stroke="#f1f5f9" strokeWidth="1"/>;})}
    <path d={areaD} fill="url(#tm-fill)"/>
    <path d={areaD} fill="url(#tm-played)" clipPath="url(#tm-clip)"/>
    <path d={pathD} fill="none" stroke="#fed7aa" strokeWidth="1.5" strokeLinecap="round"/>
    <path d={pts.slice(0,position+1).map((p,i)=>`${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ')} fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round"/>
    {pts.map((p,i)=>(<circle key={i} cx={p.x} cy={p.y} r={i===position?5:3} fill={i<=position?TC[p.type]:'#e2e8f0'} stroke={i===position?'white':'#f8fafc'} strokeWidth={i===position?2:1}/>))}
    <line x1={curX} y1={pT} x2={curX} y2={pT+iH} stroke="#2563eb" strokeWidth="1.5" strokeDasharray="3,3"/>
    <rect x={curX-14} y={pT-14} width={28} height={14} rx="3" fill="#2563eb" opacity="0.9"/>
    <text x={curX} y={pT-4} textAnchor="middle" fill="white" fontSize="7.5" fontWeight="700" style={{fontFamily:'Inter'}}>{TIMELINE[position].risk}</text>
  </svg>);
}

export default function TimeMachine() {
  const [position, setPosition] = useState(5);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>|null>(null);
  useEffect(()=>{
    if(playing){
      intervalRef.current=setInterval(()=>{
        setPosition(p=>{if(p>=TIMELINE.length-1){setPlaying(false);return p;}return p+1;});
      },800);
    }
    return ()=>{if(intervalRef.current)clearInterval(intervalRef.current);};
  },[playing]);
  const current=TIMELINE[position]; const col=TC[current.type];
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-teal-50 border border-teal-200"><Clock size={14} className="text-teal-600"/></div>
          <h1 className="section-header">Safety Time Machine</h1>
        </div>
        <p className="section-sub ml-9">Replay incident evolution — scrub through historical events</p>
      </div>
      <div className="card-glow p-5">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center border" style={{background:`${col}10`,borderColor:`${col}30`}}>
              <Clock size={16} style={{color:col}}/>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="mono text-[11px] text-slate-400">{current.time}</span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md border" style={{color:col,background:`${col}10`,borderColor:`${col}25`}}>{TLabel[current.type].toUpperCase()}</span>
              </div>
              <p className="text-[14px] font-semibold text-slate-800">{current.event}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[28px] font-bold" style={{color:col}}>{current.risk}</p>
            <p className="text-[10px] text-slate-400">risk score</p>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden mb-5 p-3 bg-slate-50 border border-slate-200">
          <RiskCurve position={position}/>
        </div>
        <div className="flex items-center justify-center gap-3 mb-5">
          {[{icon:RotateCcw,action:()=>{setPlaying(false);setPosition(0);}},{icon:Rewind,action:()=>setPosition(p=>Math.max(0,p-1))}].map(({icon:Icon,action},k)=>(
            <button key={k} onClick={action} className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 transition-all">
              <Icon size={14} className="text-slate-500"/>
            </button>
          ))}
          <button onClick={()=>setPlaying(p=>!p)}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white transition-all hover:brightness-110"
            style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',boxShadow:'0 2px 12px rgba(37,99,235,0.3)'}}>
            {playing?<Pause size={18}/>:<Play size={18} className="ml-0.5"/>}
          </button>
          {[{icon:FastForward,action:()=>setPosition(p=>Math.min(TIMELINE.length-1,p+1))},{icon:ChevronRight,action:()=>{setPlaying(false);setPosition(TIMELINE.length-1);}}].map(({icon:Icon,action},k)=>(
            <button key={k} onClick={action} className="w-10 h-10 rounded-xl flex items-center justify-center bg-white border border-slate-200 hover:bg-slate-50 transition-all">
              <Icon size={14} className="text-slate-500"/>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="mono text-[10px] text-slate-400">08:00</span>
          <input type="range" min={0} max={TIMELINE.length-1} value={position}
            onChange={e=>{setPlaying(false);setPosition(Number(e.target.value));}} className="flex-1"/>
          <span className="mono text-[10px] text-slate-400">11:00</span>
        </div>
      </div>
      <div className="card-glow p-4">
        <p className="text-[13px] font-semibold text-slate-800 mb-3">Event Log</p>
        <div className="grid grid-cols-2 gap-2">
          {TIMELINE.map((t,i)=>{
            const isCurrent=position===i; const isPast=i<position; const col=TC[t.type];
            return(<button key={i} onClick={()=>{setPlaying(false);setPosition(i);}}
              className={`flex items-center gap-3 p-2.5 rounded-xl text-left transition-all border ${isCurrent?'border-blue-200 bg-blue-50':'bg-white border-slate-200 hover:border-slate-300'} ${isPast?'opacity-50':''}`}>
              <div className="w-2 h-2 rounded-full shrink-0" style={{background:col}}/>
              <span className="mono text-[10px] text-slate-400 w-10 shrink-0">{t.time}</span>
              <span className={`text-[11px] flex-1 truncate ${isCurrent?'text-blue-700 font-semibold':'text-slate-600'}`}>{t.event}</span>
              <span className="mono text-[10px] shrink-0" style={{color:t.risk>=80?'#dc2626':t.risk>=50?'#d97706':'#059669'}}>{t.risk}</span>
            </button>);
          })}
        </div>
      </div>
    </div>
  );
}
