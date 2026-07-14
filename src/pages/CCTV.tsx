import { useState, useEffect } from 'react';
import { Eye, Camera, Shield, HardHat, Glasses, AlertTriangle, CheckCircle2, Wifi, WifiOff } from 'lucide-react';

const CAMERAS = [
  {id:'CAM-01',zone:'Entry Gate',status:'online', detections:3,last:'No helmet detected'},
  {id:'CAM-02',zone:'Zone B-3',  status:'online', detections:1,last:'No safety vest'},
  {id:'CAM-03',zone:'Zone A-1',  status:'online', detections:0,last:'All clear'},
  {id:'CAM-04',zone:'Workshop',  status:'offline',detections:0,last:'Offline'},
];
const PPE_ITEMS = [
  {name:'Helmet',      icon:HardHat, compliance:89,missing:15},
  {name:'Safety Vest', icon:Shield,  compliance:94,missing:8},
  {name:'Goggles',     icon:Glasses, compliance:72,missing:38},
  {name:'Gloves',      icon:Shield,  compliance:81,missing:26},
];
const DETECTIONS = [
  {time:'09:42',msg:'No helmet — worker near conveyor',   type:'violation'},
  {time:'09:35',msg:'All PPE compliant — Zone A-1 sweep', type:'ok'},
  {time:'09:28',msg:'No safety vest — entry gate',        type:'violation'},
  {time:'09:14',msg:'PPE verified — Zone B-3 crew',       type:'ok'},
];

function CameraFeed({camera}:{camera:typeof CAMERAS[0]}) {
  const [scanY, setScanY] = useState(0);
  useEffect(()=>{
    if(camera.status!=='online') return;
    const id=setInterval(()=>setScanY(y=>(y+2)%260),16);
    return ()=>clearInterval(id);
  },[camera.status]);
  if(camera.status==='offline') return (
    <div className="relative h-60 rounded-xl flex flex-col items-center justify-center gap-3 bg-slate-100 border border-slate-200">
      <WifiOff size={24} className="text-slate-300"/>
      <p className="text-[11px] text-slate-400">Feed unavailable</p>
    </div>
  );
  return (
    <div className="relative h-60 rounded-xl overflow-hidden border border-slate-200" style={{background:'linear-gradient(160deg,#1e293b 0%,#0f172a 100%)'}}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 260">
        <line x1="0" y1="190" x2="400" y2="190" stroke="rgba(255,255,255,0.06)" strokeWidth="1"/>
        {[60,120,180,240,300,340].map(x=><line key={x} x1={x} y1="190" x2={200} y2="260" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>)}
        <g>
          <rect x="100" y="85" width="60" height="115" fill="none" stroke="#10b981" strokeWidth="1.5" rx="4"/>
          <text x="103" y="79" fill="#10b981" fontSize="8" style={{fontFamily:'Inter'}}>✓ PPE OK</text>
          <circle cx="130" cy="100" r="13" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
          <rect x="118" y="114" width="24" height="36" rx="2" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
          <path d="M 118 97 Q 130 88 142 97" fill="rgba(16,185,129,0.3)" stroke="#10b981" strokeWidth="1.5"/>
        </g>
        <g>
          <rect x="245" y="78" width="58" height="122" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5,3" rx="4"/>
          <text x="243" y="72" fill="#ef4444" fontSize="8" style={{fontFamily:'Inter'}}>⚠ No Helmet</text>
          <circle cx="274" cy="93" r="13" fill="rgba(255,255,255,0.06)" stroke="#ef4444" strokeWidth="1"/>
          <rect x="262" y="107" width="24" height="36" rx="2" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
          <text x="264" y="90" fill="#ef4444" fontSize="11">⚠</text>
        </g>
        <line x1="0" y1={scanY} x2="400" y2={scanY} stroke="rgba(99,102,241,0.4)" strokeWidth="1.5"/>
      </svg>
      <div className="absolute top-2 left-2 flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 bg-red-500 rounded-full blink"/>
        <span className="mono text-[9px] text-red-400 font-semibold">REC</span>
      </div>
      <div className="absolute top-2 right-2 mono text-[9px] text-slate-400">{new Date().toTimeString().slice(0,8)}</div>
      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
        <span className="mono text-[9px] text-slate-400">{camera.id} · {camera.zone}</span>
        <span className="mono text-[9px] text-indigo-400">YOLOv8 · 30fps</span>
      </div>
      {camera.detections>0 && (
        <div className="absolute top-8 right-2 px-1.5 py-0.5 rounded bg-red-500/20 border border-red-500/30">
          <span className="text-[9px] text-red-400 font-bold">{camera.detections} alerts</span>
        </div>
      )}
    </div>
  );
}

export default function CCTV() {
  const [selected, setSelected] = useState(CAMERAS[0]);
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-indigo-50 border border-indigo-200"><Eye size={14} className="text-indigo-600"/></div>
          <h1 className="section-header">CCTV &amp; PPE Detection</h1>
        </div>
        <p className="section-sub ml-9">Computer vision safety gear compliance monitoring</p>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {CAMERAS.map(cam=>(
          <button key={cam.id} onClick={()=>setSelected(cam)}
            className={`text-left rounded-xl overflow-hidden transition-all border ${selected.id===cam.id?'border-indigo-300 bg-indigo-50':'border-slate-200 bg-white hover:border-slate-300'}`}>
            <div className={`relative h-20 flex items-center justify-center ${cam.status==='online'?'bg-slate-100':'bg-slate-50'}`}>
              <Camera size={18} className={cam.status==='online'?'text-slate-400':'text-slate-300'}/>
              <div className="absolute top-1.5 left-1.5 flex items-center gap-1">
                {cam.status==='online'?<Wifi size={8} className="text-emerald-500"/>:<WifiOff size={8} className="text-slate-400"/>}
                <span className="mono text-[8px] text-slate-400">{cam.id}</span>
              </div>
              {cam.detections>0 && <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 flex items-center justify-center"><span className="text-[8px] text-white font-bold">{cam.detections}</span></div>}
            </div>
            <div className="p-2">
              <p className="text-[11px] font-semibold text-slate-700">{cam.zone}</p>
              <p className={`text-[10px] mt-0.5 ${cam.detections>0?'text-red-500':'text-slate-400'}`}>{cam.last}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="col-span-3 space-y-3">
          <div className="flex items-center justify-between">
            <div><p className="text-[13px] font-semibold text-slate-800">{selected.id} — {selected.zone}</p><p className="text-[10px] text-slate-400 mt-0.5">AI vision analysis active · YOLOv8</p></div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200">
              <div className="w-1 h-1 rounded-full bg-indigo-500"/><span className="text-[10px] text-indigo-600 font-semibold">AI Active</span>
            </div>
          </div>
          <CameraFeed camera={selected}/>
          <div className="card-glow p-3.5">
            <p className="label mb-2.5">Recent Detections</p>
            <div className="space-y-2">
              {DETECTIONS.map((d,i)=>(
                <div key={i} className="flex items-center gap-2.5 py-1.5 border-b border-slate-100 last:border-0">
                  <span className="mono text-[10px] text-slate-400 w-10 shrink-0">{d.time}</span>
                  {d.type==='violation'?<AlertTriangle size={11} className="text-red-500 shrink-0"/>:<CheckCircle2 size={11} className="text-emerald-500 shrink-0"/>}
                  <span className={`text-[11px] ${d.type==='violation'?'text-red-600':'text-emerald-600'}`}>{d.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-2 space-y-4">
          <div className="card-glow p-4">
            <div className="flex items-center gap-2 mb-4"><Shield size={13} className="text-slate-400"/><p className="text-[13px] font-semibold text-slate-800">PPE Compliance</p></div>
            <div className="space-y-4">
              {PPE_ITEMS.map(({name,icon:Icon,compliance,missing})=>{
                const col=compliance>85?'#059669':compliance>75?'#d97706':'#dc2626';
                return(<div key={name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2"><Icon size={12} className="text-slate-400"/><span className="text-[12px] text-slate-600">{name}</span></div>
                    <span className="mono text-[12px] font-bold" style={{color:col}}>{compliance}%</span>
                  </div>
                  <div className="relative h-2.5 rounded-full overflow-hidden bg-slate-100">
                    <div className="h-2.5 rounded-full transition-all duration-700" style={{width:`${compliance}%`,background:col}}/>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">{missing} workers non-compliant</p>
                </div>);
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="card-glow p-4 text-center bg-emerald-50 border-emerald-100"><p className="text-[28px] font-bold text-emerald-600">84%</p><p className="label mt-1">Overall</p></div>
            <div className="card-glow p-4 text-center bg-red-50 border-red-100"><p className="text-[28px] font-bold text-red-600">87</p><p className="label mt-1">Violations</p></div>
          </div>
          <div className="card-glow p-4 flex flex-col items-center gap-2">
            <p className="label">Facility PPE Score</p>
            <svg width={100} height={100} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#f1f5f9" strokeWidth="8"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="#059669" strokeWidth="8"
                strokeLinecap="round" strokeDasharray={`${0.84*2*Math.PI*38} ${2*Math.PI*38}`}
                transform="rotate(-90 50 50)" style={{filter:'drop-shadow(0 0 4px rgba(5,150,105,0.4))'}}/>
              <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fill="#059669" fontSize="16" fontWeight="800" style={{fontFamily:'Inter'}}>84%</text>
            </svg>
            <p className="text-[10px] text-slate-400">4 PPE categories monitored</p>
          </div>
        </div>
      </div>
    </div>
  );
}
