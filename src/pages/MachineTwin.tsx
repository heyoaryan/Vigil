import { useState } from 'react';
import { Cpu, Thermometer, Activity, Gauge, AlertTriangle, Zap } from 'lucide-react';

const MACHINES = [
  { id:'M-07', name:'Hydraulic Press', zone:'B-3', temp:78, vibration:7.4, pressure:215, runtime:1240, health:42, status:'critical', failIn:'~72h',  failProb:87, action:'Stop Now' },
  { id:'M-02', name:'Conveyor Belt',   zone:'A-1', temp:54, vibration:3.2, pressure:0,   runtime:8600, health:68, status:'medium',   failIn:'~21d',  failProb:34, action:'Inspect Soon' },
  { id:'M-12', name:'Air Compressor',  zone:'C-2', temp:62, vibration:2.1, pressure:120, runtime:4200, health:81, status:'safe',     failIn:'~60d',  failProb:12, action:'Monitor' },
  { id:'M-05', name:'Welding Robot',   zone:'B-1', temp:71, vibration:4.8, pressure:0,   runtime:2300, health:55, status:'high',     failIn:'~14d',  failProb:54, action:'Inspect' },
];
const LC:Record<string,string>  = { critical:'#dc2626', high:'#ea580c', medium:'#d97706', safe:'#059669' };
const LBg:Record<string,string> = { critical:'bg-red-50',    high:'bg-orange-50',  medium:'bg-amber-50',  safe:'bg-emerald-50' };
const LBdr:Record<string,string>= { critical:'border-red-200', high:'border-orange-200', medium:'border-amber-200', safe:'border-emerald-200' };
const LTxt:Record<string,string>= { critical:'text-red-600', high:'text-orange-600', medium:'text-amber-600', safe:'text-emerald-600' };

function HealthRing({ value, status }: { value:number; status:string }) {
  const R=32; const cx=40; const cy=40;
  const arc=(value/100)*2*Math.PI*R; const col=LC[status];
  return (
    <svg width={80} height={80} viewBox="0 0 80 80">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#f1f5f9" strokeWidth="6"/>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={col} strokeWidth="6"
        strokeLinecap="round" strokeDasharray={`${arc} ${2*Math.PI*R}`}
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{filter:`drop-shadow(0 0 4px ${col}50)`,transition:'stroke-dasharray 1s ease-out'}}/>
      <text x={cx} y={cy+1} textAnchor="middle" dominantBaseline="middle" fill={col}
        fontSize="14" fontWeight="700" style={{fontFamily:'Inter'}}>{value}%</text>
    </svg>
  );
}

function MachineSchematic({ machine }: { machine:typeof MACHINES[0] }) {
  const col=LC[machine.status]; const isCrit=machine.status==='critical';
  return (
    <svg viewBox="0 0 240 140" className="w-full" style={{height:130}}>
      <rect x="20" y="108" width="200" height="14" rx="3" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1"/>
      <rect x="55" y="38" width="130" height="72" rx="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5"/>
      <rect x="72" y="52" width="96" height="44" rx="4" fill="white" stroke="#e2e8f0" strokeWidth="1"/>
      <rect x="104" y="20" width="32" height="20" rx="3" fill="white" stroke={col} strokeWidth="1.5"/>
      <line x1="120" y1="38" x2="120" y2="52" stroke={col} strokeWidth="2" strokeLinecap="round"/>
      <line x1="55" y1="74" x2="30" y2="74" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="26" cy="74" r="4" fill="white" stroke="#e2e8f0" strokeWidth="1"/>
      <line x1="185" y1="74" x2="210" y2="74" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="214" cy="74" r="4" fill="white" stroke="#e2e8f0" strokeWidth="1"/>
      <circle cx="165" cy="28" r="5" fill={col} opacity="0.9">
        {isCrit && <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1s" repeatCount="indefinite"/>}
      </circle>
      {isCrit && (
        <>
          <circle cx="120" cy="74" r="20" fill="none" stroke={col} strokeWidth="0.8" opacity="0.3">
            <animate attributeName="r" values="20;45;20" dur="1.8s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0;0.3" dur="1.8s" repeatCount="indefinite"/>
          </circle>
        </>
      )}
      <text x="120" y="76" textAnchor="middle" dominantBaseline="middle" fill="#94a3b8" fontSize="10"
        style={{fontFamily:'JetBrains Mono,monospace'}}>{machine.id}</text>
    </svg>
  );
}

function TelCard({ icon:Icon, label, value, unit, pct, status }: {icon:any;label:string;value:number;unit:string;pct:number;status:string}) {
  const col=LC[status]||'#059669';
  return (
    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Icon size={11} style={{color:col}}/>
          <span className="text-[10px] text-slate-400">{label}</span>
        </div>
        <span className="mono text-[12px] font-bold" style={{color:col}}>{value}<span className="text-[9px] text-slate-400 ml-0.5">{unit}</span></span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden bg-slate-200">
        <div className="h-1.5 rounded-full transition-all duration-700" style={{width:`${pct}%`,background:col}}/>
      </div>
    </div>
  );
}

export default function MachineTwin() {
  const [selected, setSelected] = useState(MACHINES[0]);
  const m=selected;
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-cyan-50 border border-cyan-200">
            <Cpu size={14} className="text-cyan-600"/>
          </div>
          <h1 className="section-header">Machine Digital Twin</h1>
        </div>
        <p className="section-sub ml-9">Predictive maintenance &amp; real-time equipment telemetry</p>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-2 space-y-2">
          {MACHINES.map(mac=>{
            const isActive=selected.id===mac.id;
            return(
              <button key={mac.id} onClick={()=>setSelected(mac)}
                className={`w-full text-left p-4 rounded-xl transition-all border ${isActive?`${LBg[mac.status]} ${LBdr[mac.status]}`:'bg-white border-slate-200 hover:border-slate-300'}`}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[13px] font-semibold text-slate-800">{mac.name}</p>
                    <p className="mono text-[10px] text-slate-400 mt-0.5">{mac.id} · Zone {mac.zone}</p>
                  </div>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-white border ${LBdr[mac.status]} ${LTxt[mac.status]}`}>{mac.status.toUpperCase()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full overflow-hidden bg-slate-200">
                    <div className="h-2 rounded-full transition-all"
                      style={{width:`${mac.health}%`,background:mac.health>70?'#10b981':mac.health>50?'#f59e0b':'#ef4444'}}/>
                  </div>
                  <span className={`text-[10px] font-semibold ${LTxt[mac.status]}`}>{mac.health}%</span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="card-glow col-span-3 p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="label mb-1">Machine Digital Twin</p>
              <p className="text-[18px] font-bold text-slate-800">{m.name}</p>
              <p className="mono text-[11px] text-slate-400 mt-0.5">{m.id} · Zone {m.zone} · {m.runtime}h runtime</p>
            </div>
            <HealthRing value={m.health} status={m.status}/>
          </div>
          <div className="relative rounded-xl overflow-hidden mb-4 bg-slate-50 border border-slate-200">
            <MachineSchematic machine={m}/>
            {m.status==='critical' && (
              <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-red-50 border border-red-200">
                <AlertTriangle size={10} className="text-red-500 blink"/>
                <span className="text-[10px] text-red-600 font-semibold">Failure Imminent</span>
              </div>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2 mb-4">
            <TelCard icon={Thermometer} label="Temperature" value={m.temp} unit="°C"
              pct={(m.temp/100)*100} status={m.temp>75?'critical':m.temp>60?'high':'safe'}/>
            <TelCard icon={Activity} label="Vibration" value={m.vibration} unit="mm/s"
              pct={(m.vibration/10)*100} status={m.vibration>7?'critical':m.vibration>5?'high':'safe'}/>
            <TelCard icon={Gauge} label="Pressure" value={m.pressure} unit="bar"
              pct={(m.pressure/300)*100} status={m.pressure>200?'high':'safe'}/>
            <TelCard icon={Cpu} label="Health" value={m.health} unit="%"
              pct={m.health} status={m.health<50?'critical':m.health<70?'medium':'safe'}/>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={13} className="text-amber-500"/>
              <p className="text-[12px] font-semibold text-slate-800">AI Failure Prediction</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                {label:'Time to Failure',   value:m.failIn,           color:LC[m.status]},
                {label:'Fail Probability',  value:`${m.failProb}%`,   color:LC[m.status]},
                {label:'Recommendation',    value:m.action,           color:'#2563eb'},
              ].map(({label,value,color})=>(
                <div key={label} className="text-center p-2.5 rounded-lg bg-white border border-slate-200">
                  <p className="text-[9px] text-slate-400 mb-1">{label}</p>
                  <p className="text-[13px] font-bold" style={{color}}>{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-[10px] mb-1.5">
                <span className="text-slate-400">Failure probability</span>
                <span style={{color:LC[m.status]}}>{m.failProb}%</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden bg-slate-200">
                <div className="h-2 rounded-full transition-all duration-700"
                  style={{width:`${m.failProb}%`,background:LC[m.status]}}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
