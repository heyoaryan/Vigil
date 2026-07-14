import { useState, useEffect } from 'react';
import { Users, Heart, Thermometer, Activity, Shield, AlertTriangle, MapPin } from 'lucide-react';

const WORKERS = [
  { id:'W-0142', name:'Arjun K.',  role:'Welder',      zone:'B-3', hr:112, temp:37.2, fatigue:78, ppe:true,  steps:8420, status:'critical' },
  { id:'W-0089', name:'Ravi S.',   role:'Rigger',      zone:'A-1', hr:86,  temp:36.8, fatigue:45, ppe:false, steps:6120, status:'high' },
  { id:'W-0331', name:'Meena D.', role:'Inspector',   zone:'C-2', hr:72,  temp:36.6, fatigue:28, ppe:true,  steps:4800, status:'safe' },
  { id:'W-0210', name:'Khan A.',   role:'Fitter',      zone:'B-1', hr:98,  temp:37.0, fatigue:62, ppe:true,  steps:7230, status:'high' },
  { id:'W-0156', name:'Jose M.',   role:'Electrician', zone:'A-2', hr:68,  temp:36.5, fatigue:18, ppe:true,  steps:3900, status:'safe' },
  { id:'W-0421', name:'Lin T.',    role:'Operator',    zone:'C-1', hr:104, temp:37.4, fatigue:71, ppe:true,  steps:9050, status:'medium' },
];

const LC:Record<string,string>  = { critical:'#dc2626', high:'#ea580c', medium:'#d97706', safe:'#059669' };
const LBg:Record<string,string> = { critical:'bg-red-50',    high:'bg-orange-50',  medium:'bg-amber-50',  safe:'bg-emerald-50' };
const LBdr:Record<string,string>= { critical:'border-red-200', high:'border-orange-200', medium:'border-amber-200', safe:'border-emerald-200' };
const LTxt:Record<string,string>= { critical:'text-red-600',  high:'text-orange-600', medium:'text-amber-600', safe:'text-emerald-600' };
const LBar:Record<string,string>= { critical:'#ef4444', high:'#f97316', medium:'#f59e0b', safe:'#10b981' };

function HrLine({ hr, color }: { hr:number; color:string }) {
  const base=Math.max(40,hr-30); const peak=hr;
  const points=[base,base+5,base-3,base+2,peak+15,base-8,peak,base+4,base,base+2,base-2,base];
  const W=70; const H=20;
  const max=Math.max(...points); const min=Math.min(...points);
  const pts=points.map((v,i)=>`${(i/(points.length-1))*W},${H-((v-min)/(max-min))*H}`).join(' ');
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
    <polyline points={pts} fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>);
}

function BodySilhouette({ worker }: { worker:typeof WORKERS[0] }) {
  const sensors = [
    { x:56, y:52, color:'#dc2626', label:'HR',   value:`${worker.hr}` },
    { x:72, y:46, color:'#ea580c', label:'TEMP', value:`${worker.temp}°` },
    { x:40, y:48, color:'#d97706', label:'FTG',  value:`${worker.fatigue}` },
    { x:56, y:82, color:'#059669', label:'O2',   value:'98%' },
  ];
  return (
    <div className="relative flex items-center justify-center h-52">
      <svg viewBox="0 0 112 170" className="h-48">
        <circle cx="56" cy="85" r="55" fill={LC[worker.status]} opacity="0.04" />
        <circle cx="56" cy="22" r="13" fill="none" stroke="#e2e8f0" strokeWidth="1.5"/>
        <line x1="56" y1="35" x2="56" y2="44" stroke="#e2e8f0" strokeWidth="2"/>
        <path d="M 36 44 Q 56 42 76 44 L 78 88 Q 56 92 34 88 Z" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5"/>
        <path d="M 36 50 Q 22 62 18 80" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round"/>
        <path d="M 76 50 Q 90 62 94 80" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round"/>
        <path d="M 44 88 Q 40 115 38 148" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round"/>
        <path d="M 68 88 Q 72 115 74 148" fill="none" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round"/>
        {sensors.map((s,i)=>(
          <g key={i}>
            <circle cx={s.x} cy={s.y} r="8" fill={s.color} opacity="0.1">
              <animate attributeName="r" values="8;14;8" dur={`${1.2+i*0.2}s`} repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.1;0;0.1" dur={`${1.2+i*0.2}s`} repeatCount="indefinite"/>
            </circle>
            <circle cx={s.x} cy={s.y} r="3.5" fill={s.color} opacity="0.9"/>
          </g>
        ))}
      </svg>
      <div className="absolute top-4 right-1 space-y-1">
        {sensors.map(s=>(<div key={s.label} className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full" style={{background:s.color}}/>
          <span className="text-[9px] text-slate-400 mono">{s.label}:{s.value}</span>
        </div>))}
      </div>
    </div>
  );
}

export default function WorkerTwin() {
  const [selected, setSelected] = useState(WORKERS[0]);
  useEffect(() => {}, []);
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-blue-50 border border-blue-200">
            <Users size={14} className="text-blue-600"/>
          </div>
          <h1 className="section-header">Worker Digital Twin</h1>
        </div>
        <p className="section-sub ml-9">Real-time physiological &amp; behavioral monitoring of {WORKERS.length} active workers</p>
      </div>

      <div className="grid grid-cols-5 gap-4">
        <div className={`card-glow col-span-2 p-5 ${LBg[selected.status]} border ${LBdr[selected.status]}`}>
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="label mb-1">Live Worker Feed</p>
              <p className="text-[18px] font-bold text-slate-800">{selected.name}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{selected.id} · {selected.role}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg bg-white border ${LBdr[selected.status]} ${LTxt[selected.status]}`}>{selected.status.toUpperCase()}</span>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <MapPin size={9}/>Zone {selected.zone}
              </div>
            </div>
          </div>
          <BodySilhouette worker={selected}/>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {[
              {icon:Heart,     label:'Heart Rate',  value:selected.hr,      unit:'bpm', status:selected.hr>100?'critical':'safe'},
              {icon:Thermometer,label:'Body Temp',  value:selected.temp,    unit:'°C',  status:selected.temp>37.1?'high':'safe'},
              {icon:Activity,  label:'Fatigue Idx', value:selected.fatigue, unit:'',    status:selected.fatigue>70?'critical':selected.fatigue>50?'medium':'safe'},
            ].map(({icon:Icon,label,value,unit,status})=>(
              <div key={label} className="rounded-xl p-2.5 bg-white border border-slate-200">
                <Icon size={11} style={{color:LC[status]}}/>
                <p className="text-[9px] text-slate-400 mt-1">{label}</p>
                <p className="text-[14px] font-bold mt-0.5" style={{color:LC[status]}}>
                  {value}<span className="text-[9px] text-slate-400 ml-0.5">{unit}</span>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 p-2.5 rounded-xl bg-white border border-slate-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] text-slate-400">HR trace · live</span>
              <div className="flex items-center gap-1">
                <div className="w-1 h-1 rounded-full bg-red-500 blink"/>
                <span className="mono text-[9px] text-red-500">{selected.hr} bpm</span>
              </div>
            </div>
            <HrLine hr={selected.hr} color={LC[selected.status]}/>
          </div>
          <div className={`mt-3 flex items-center justify-between p-2.5 rounded-xl bg-white border ${selected.ppe?'border-emerald-200':'border-red-200'}`}>
            <div className="flex items-center gap-2">
              <Shield size={11} style={{color:selected.ppe?'#059669':'#dc2626'}}/>
              <span className="text-[11px] font-semibold" style={{color:selected.ppe?'#059669':'#dc2626'}}>
                PPE {selected.ppe?'Compliant':'VIOLATION'}
              </span>
            </div>
            {!selected.ppe && <AlertTriangle size={11} className="text-red-500 blink"/>}
          </div>
        </div>

        <div className="card-glow col-span-3 p-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[13px] font-semibold text-slate-800">Workforce Roster</p>
            <div className="flex items-center gap-3 text-[10px]">
              <span className="text-slate-400">{WORKERS.length} active</span>
              <span className="text-red-600 font-semibold">{WORKERS.filter(w=>w.status==='critical').length} critical</span>
            </div>
          </div>
          <div className="space-y-1.5">
            {WORKERS.map(w=>{
              const isSelected=selected.id===w.id;
              return(
                <button key={w.id} onClick={()=>setSelected(w)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all border ${isSelected?`${LBg[w.status]} ${LBdr[w.status]}`:'bg-white border-slate-200 hover:border-slate-300'}`}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[11px] font-bold text-white"
                    style={{background:LC[w.status]}}>
                    {w.name.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[12px] font-semibold text-slate-800">{w.name}</p>
                      <span className="text-[9px] text-slate-400">{w.role}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1"><MapPin size={8}/>Zone {w.zone}</span>
                      <span className="flex items-center gap-1"><Heart size={8}/>{w.hr} bpm</span>
                    </div>
                  </div>
                  <div className="w-20 space-y-1">
                    <div className="flex justify-between text-[9px]">
                      <span className="text-slate-400">Fatigue</span>
                      <span style={{color:LBar[w.fatigue>70?'critical':w.fatigue>50?'medium':'safe']}}>{w.fatigue}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100">
                      <div className="h-1.5 rounded-full transition-all"
                        style={{width:`${w.fatigue}%`,background:LBar[w.fatigue>70?'critical':w.fatigue>50?'medium':'safe']}}/>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Shield size={11} style={{color:w.ppe?'#059669':'#dc2626'}}/>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-white border ${LBdr[w.status]} ${LTxt[w.status]}`}>{w.status.toUpperCase()}</span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <p className="label mb-3">Step Count · Today</p>
            <div className="grid grid-cols-6 gap-2">
              {WORKERS.map(w=>{
                const pct=(w.steps/10000)*100;
                return(
                  <div key={w.id} className="flex flex-col items-center gap-1">
                    <div className="w-full h-16 rounded-lg relative overflow-hidden bg-slate-100">
                      <div className="absolute bottom-0 left-0 right-0 rounded-lg transition-all duration-700"
                        style={{height:`${pct}%`,background:LC[w.status]+'30',borderTop:`2px solid ${LC[w.status]}`}}/>
                    </div>
                    <span className="text-[9px] text-slate-500">{(w.steps/1000).toFixed(1)}k</span>
                    <span className="text-[9px] text-slate-400">{w.name.split(' ')[0]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
