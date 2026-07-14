import { AlertTriangle, Phone, MapPin, Users, Siren, Wind, CheckCircle2, Activity } from 'lucide-react';

const RESPONSE_STEPS = [
  {id:1,title:'Detect',  desc:'Compound risk engine triggers critical alert',  status:'done',   time:'09:42:01'},
  {id:2,title:'Notify',  desc:'SMS + push sent to 8 emergency responders',     status:'done',   time:'09:42:08'},
  {id:3,title:'Evacuate',desc:'Zone B-3 evacuation order issued',              status:'active', time:'09:42:15'},
  {id:4,title:'Isolate', desc:'Gas supply cutoff + ventilation engaged',       status:'pending',time:'—'},
  {id:5,title:'Medical', desc:'Ambulance dispatched — ETA 8 min',              status:'pending',time:'—'},
  {id:6,title:'Report',  desc:'Auto-incident report generated',                status:'pending',time:'—'},
];
const CONTACTS = [
  {name:'Fire Station',        num:'101',    status:'dispatched',color:'#dc2626'},
  {name:'Ambulance',           num:'102',    status:'en route',  color:'#ea580c'},
  {name:'Site Safety Officer', num:'Ravi M.',status:'on site',   color:'#059669'},
];

export default function Emergency() {
  const doneCount=RESPONSE_STEPS.filter(s=>s.status==='done').length;
  const total=RESPONSE_STEPS.length;
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-red-50 border border-red-200"><AlertTriangle size={14} className="text-red-500"/></div>
          <h1 className="section-header">Emergency Response</h1>
        </div>
        <p className="section-sub ml-9">Automated incident response orchestration &amp; evacuation management</p>
      </div>
      {/* Banner */}
      <div className="relative overflow-hidden rounded-xl p-5 bg-red-50 border-2 border-red-300">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-100 border border-red-200">
              <Siren size={20} className="text-red-500 blink"/>
            </div>
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-red-500 text-white blink">ACTIVE EMERGENCY</span>
                <span className="mono text-[10px] text-slate-400">09:42</span>
              </div>
              <p className="text-[16px] font-bold text-slate-800">Gas Leak — Zone B-3</p>
              <p className="text-[12px] text-slate-500 mt-1">Triggered by Compound Risk Engine · Severity: <span className="text-red-600 font-semibold">Critical</span></p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-all">Acknowledge</button>
            <button className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-all">Resolve</button>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between text-[10px] mb-1.5">
            <span className="text-slate-500">Response progress</span>
            <span className="text-slate-600 font-semibold">{doneCount}/{total} steps complete</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden bg-red-200">
            <div className="h-1.5 rounded-full transition-all" style={{width:`${(doneCount/total)*100}%`,background:'linear-gradient(90deg,#059669,#2563eb)'}}/>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card-glow col-span-3 p-4">
          <p className="text-[13px] font-semibold text-slate-800 mb-4">Response Protocol</p>
          <div className="relative pl-7">
            <div className="absolute left-2.5 top-0 bottom-0 w-px bg-slate-200"/>
            {RESPONSE_STEPS.map(step=>{
              const isDone=step.status==='done'; const isActive=step.status==='active'; const isPending=step.status==='pending';
              return(<div key={step.id} className={`relative mb-3 last:mb-0 ${isPending?'opacity-40':''}`}>
                <div className="absolute -left-[22px] top-3 w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
                  style={{background:isDone?'#059669':isActive?'#2563eb':'#e2e8f0',animation:isActive?'blink 1.5s ease-in-out infinite':undefined}}>
                  {isDone&&<CheckCircle2 size={8} className="text-white"/>}
                  {isActive&&<Activity size={8} className="text-white"/>}
                </div>
                <div className={`p-3.5 rounded-xl border ${isDone?'bg-emerald-50 border-emerald-200':isActive?'bg-blue-50 border-blue-200':'bg-white border-slate-200'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[12px] font-bold ${isDone?'text-emerald-700':isActive?'text-blue-700':'text-slate-400'}`}>{step.id}. {step.title}</span>
                    <span className="mono text-[10px] text-slate-400">{step.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-500">{step.desc}</p>
                  {isActive&&<div className="mt-2.5 h-1 rounded-full overflow-hidden bg-blue-100">
                    <div className="h-1 rounded-full bg-blue-500 animate-pulse" style={{width:'60%'}}/>
                  </div>}
                </div>
              </div>);
            })}
          </div>
        </div>
        <div className="col-span-2 space-y-4">
          <div className="card-glow p-4">
            <div className="flex items-center gap-2 mb-3"><Users size={13} className="text-blue-500"/><p className="text-[13px] font-semibold text-slate-800">Evacuation Status</p></div>
            <div className="grid grid-cols-3 gap-2 mb-3 text-center">
              {[['28','Evacuated','text-emerald-600','bg-emerald-50','border-emerald-100'],['4','In Transit','text-amber-600','bg-amber-50','border-amber-100'],['0','Remaining','text-blue-600','bg-blue-50','border-blue-100']].map(([v,l,tc,bg,bdr])=>(
                <div key={l} className={`p-2 rounded-lg ${bg} border ${bdr}`}>
                  <p className={`text-[22px] font-bold ${tc}`}>{v}</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
            <div className="h-2.5 rounded-full overflow-hidden bg-slate-100">
              <div className="h-2.5 rounded-full" style={{width:'88%',background:'linear-gradient(90deg,#059669,#2563eb)'}}/>
            </div>
            <p className="text-[10px] text-slate-400 mt-1.5">88% evacuated · Zone B-3</p>
          </div>
          <div className="card-glow p-4">
            <div className="flex items-center gap-2 mb-3"><Phone size={13} className="text-slate-400"/><p className="text-[13px] font-semibold text-slate-800">Emergency Contacts</p></div>
            <div className="space-y-2">
              {CONTACTS.map(c=>(<div key={c.name} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{background:c.color}}/>
                  <div><p className="text-[12px] text-slate-700 font-medium">{c.name}</p><p className="text-[10px] text-slate-400">{c.num}</p></div>
                </div>
                <span className="text-[9px] font-semibold px-2 py-0.5 rounded-md border" style={{color:c.color,background:`${c.color}08`,borderColor:`${c.color}20`}}>{c.status}</span>
              </div>))}
            </div>
          </div>
          <div className="card-glow p-4">
            <div className="flex items-center gap-2 mb-3"><Wind size={13} className="text-teal-500"/><p className="text-[13px] font-semibold text-slate-800">Wind &amp; Dispersion</p></div>
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0">
                <svg width={64} height={64} viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1"/>
                  {[['N',32,8],['S',32,58],['W',8,34],['E',58,34]].map(([d,x,y])=>(
                    <text key={d as string} x={x as number} y={y as number} textAnchor="middle" fill="#94a3b8" fontSize="7" style={{fontFamily:'Inter'}}>{d}</text>
                  ))}
                  <line x1="32" y1="32" x2="46" y2="18" stroke="#0891b2" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="46" cy="18" r="3" fill="#0891b2"/>
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-800">NE · 12 km/h</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Gas dispersing north-east</p>
                <div className="flex items-center gap-1.5 mt-2"><MapPin size={9} className="text-blue-500"/><span className="text-[10px] text-blue-600 font-medium">Safe zone: Gate C</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
