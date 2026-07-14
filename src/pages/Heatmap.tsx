import { useState } from 'react';
import { Map, Flame, Users, AlertTriangle } from 'lucide-react';

const ZONES = [
  {id:'A-1',col:1,row:0,risk:30,incidents:2, workers:18},
  {id:'A-2',col:2,row:0,risk:15,incidents:0, workers:12},
  {id:'A-3',col:3,row:0,risk:20,incidents:1, workers:8 },
  {id:'B-1',col:0,row:1,risk:65,incidents:5, workers:24},
  {id:'B-2',col:1,row:1,risk:45,incidents:3, workers:20},
  {id:'B-3',col:2,row:1,risk:92,incidents:9, workers:32},
  {id:'C-1',col:0,row:2,risk:18,incidents:1, workers:14},
  {id:'C-2',col:1,row:2,risk:48,incidents:4, workers:22},
  {id:'C-3',col:2,row:2,risk:22,incidents:1, workers:10},
];

function rC(r:number){
  if(r>=80) return {fill:'rgba(220,38,38,0.1)',  stroke:'#dc2626',text:'text-red-600',   bar:'#dc2626'};
  if(r>=60) return {fill:'rgba(234,88,12,0.08)', stroke:'#ea580c',text:'text-orange-600',bar:'#ea580c'};
  if(r>=40) return {fill:'rgba(217,119,6,0.07)', stroke:'#d97706',text:'text-amber-600', bar:'#d97706'};
  return           {fill:'rgba(5,150,105,0.06)', stroke:'#059669',text:'text-emerald-600',bar:'#059669'};
}

function HeatmapSVG({zones,selected,onSelect}:{zones:typeof ZONES;selected:string|null;onSelect:(id:string)=>void}) {
  const COLS=4; const ROWS=3; const W=480; const H=320;
  const CW=W/COLS; const CH=H/ROWS;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{height:320}}>
      <defs><filter id="hm-blur"><feGaussianBlur stdDeviation="20"/></filter></defs>
      <rect width={W} height={H} fill="#fafafa" rx="12"/>
      {[1,2,3].map(c=><line key={`v${c}`} x1={c*CW} y1={0} x2={c*CW} y2={H} stroke="#f1f5f9" strokeWidth="1"/>)}
      {[1,2].map(r=><line key={`h${r}`} x1={0} y1={r*CH} x2={W} y2={r*CH} stroke="#f1f5f9" strokeWidth="1"/>)}
      {zones.map(z=>{
        const c=rC(z.risk);
        return(<circle key={`b-${z.id}`} cx={(z.col+0.5)*CW} cy={(z.row+0.5)*CH}
          r={(z.risk/100)*CW*0.5+18} fill={c.fill} filter="url(#hm-blur)"/>);
      })}
      {zones.map(z=>{
        const c=rC(z.risk); const x=z.col*CW+4; const y=z.row*CH+4;
        const cw=CW-8; const ch=CH-8; const cx=x+cw/2; const cy=y+ch/2;
        const isSel=selected===z.id; const isCrit=z.risk>=80;
        return(<g key={z.id} onClick={()=>onSelect(z.id)} style={{cursor:'pointer'}}>
          <rect x={x} y={y} width={cw} height={ch} rx="8"
            fill={isSel?c.fill.replace('0.1','0.18'):c.fill}
            stroke={c.stroke} strokeWidth={isSel?2:1}
            style={{filter:isSel?`drop-shadow(0 0 6px ${c.stroke}40)`:undefined}}/>
          {isCrit&&<rect x={x} y={y} width={cw} height={ch} rx="8" fill="none" stroke={c.stroke} strokeWidth="1.5" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0;0.4" dur="1.5s" repeatCount="indefinite"/>
          </rect>}
          <text x={cx} y={cy-14} textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" style={{fontFamily:'Inter'}}>{z.id}</text>
          <text x={cx} y={cy+4}  textAnchor="middle" fill={c.stroke} fontSize="22" fontWeight="800" style={{fontFamily:'Inter'}}>{z.risk}</text>
          <text x={cx} y={cy+18} textAnchor="middle" fill="#94a3b8" fontSize="8" style={{fontFamily:'Inter'}}>{z.incidents} incidents</text>
        </g>);
      })}
    </svg>
  );
}

export default function Heatmap() {
  const [selected, setSelected] = useState<string|null>('B-3');
  const selectedZone=ZONES.find(z=>z.id===selected);
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-red-50 border border-red-200"><Map size={14} className="text-red-500"/></div>
          <h1 className="section-header">Geospatial Safety Heatmap</h1>
        </div>
        <p className="section-sub ml-9">Risk density visualization — click any zone to inspect</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {[{label:'Peak Zone Risk',value:'92',color:'text-red-600',bg:'bg-red-50',bdr:'border-red-100'},{label:'Critical Zones',value:'1',color:'text-red-600',bg:'bg-red-50',bdr:'border-red-100'},{label:'Incidents (30d)',value:'26',color:'text-orange-600',bg:'bg-orange-50',bdr:'border-orange-100'},{label:'Workers Exposed',value:'160',color:'text-blue-600',bg:'bg-blue-50',bdr:'border-blue-100'}].map(({label,value,color,bg,bdr})=>(
          <div key={label} className={`card-glow p-4 ${bg} border ${bdr}`}>
            <p className="label">{label}</p><p className={`text-[28px] font-bold mt-1.5 ${color}`}>{value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card-glow col-span-3 p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-semibold text-slate-800">Facility Risk Map</p>
            <div className="flex items-center gap-3 text-[10px]">
              {[['#059669','Low'],['#d97706','Med'],['#ea580c','High'],['#dc2626','Crit']].map(([c,l])=>(
                <span key={l} className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2 h-2 rounded-sm" style={{background:c}}/>{l}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl overflow-hidden border border-slate-200">
            <HeatmapSVG zones={ZONES} selected={selected} onSelect={setSelected}/>
          </div>
          {selectedZone && (
            <div className="mt-3 p-3 rounded-xl flex items-center gap-4 bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{background:rC(selectedZone.risk).stroke}}/>
                <span className="text-[12px] font-bold text-slate-800">Zone {selectedZone.id}</span>
              </div>
              <span className="text-[11px] text-slate-400">Risk <span className="font-bold" style={{color:rC(selectedZone.risk).stroke}}>{selectedZone.risk}/100</span></span>
              <span className="text-[11px] text-slate-400"><span className="text-slate-600 font-medium">{selectedZone.incidents}</span> incidents</span>
              <span className="text-[11px] text-slate-400"><span className="text-slate-600 font-medium">{selectedZone.workers}</span> workers</span>
            </div>
          )}
        </div>
        <div className="col-span-2 space-y-4">
          <div className="card-glow p-4">
            <div className="flex items-center gap-2 mb-3"><Flame size={13} className="text-red-500"/><p className="text-[13px] font-semibold text-slate-800">Top Hotspots</p></div>
            <div className="space-y-2.5">
              {[...ZONES].sort((a,b)=>b.risk-a.risk).slice(0,6).map((z,i)=>{
                const c=rC(z.risk);
                return(<button key={z.id} onClick={()=>setSelected(z.id)} className="w-full flex items-center gap-3 transition-all">
                  <span className="text-[10px] text-slate-300 w-3 shrink-0">{i+1}</span>
                  <span className="text-[11px] font-semibold text-slate-600 w-10 shrink-0">{z.id}</span>
                  <div className="flex-1 h-2 rounded-full overflow-hidden bg-slate-100">
                    <div className="h-2 rounded-full" style={{width:`${z.risk}%`,background:c.bar}}/>
                  </div>
                  <span className={`text-[11px] font-bold w-6 text-right ${c.text}`}>{z.risk}</span>
                </button>);
              })}
            </div>
          </div>
          {selectedZone && (
            <div className="card-glow p-4">
              <div className="flex items-center gap-2 mb-3"><AlertTriangle size={13} style={{color:rC(selectedZone.risk).stroke}}/><p className="text-[13px] font-semibold text-slate-800">Zone {selectedZone.id} Detail</p></div>
              <div className="space-y-2 text-[12px]">
                {[{label:'Risk Score',value:`${selectedZone.risk}/100`,color:rC(selectedZone.risk).stroke},{label:'Incidents',value:selectedZone.incidents.toString(),color:'#ea580c'},{label:'Workers',value:selectedZone.workers.toString(),color:'#2563eb'}].map(({label,value,color})=>(
                  <div key={label} className="flex justify-between py-1.5 border-b border-slate-100 last:border-0">
                    <span className="text-slate-400">{label}</span>
                    <span className="font-bold" style={{color}}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="card-glow p-4">
            <div className="flex items-center gap-2 mb-3"><Users size={13} className="text-blue-500"/><p className="text-[13px] font-semibold text-slate-800">Worker Exposure</p></div>
            <div className="space-y-2">
              {ZONES.filter(z=>z.risk>=40).map(z=>{
                const c=rC(z.risk);
                return(<div key={z.id} className="flex items-center gap-2 text-[11px]">
                  <span className="text-slate-400 w-8">{z.id}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100">
                    <div className="h-1.5 rounded-full" style={{width:`${(z.workers/32)*100}%`,background:c.bar}}/>
                  </div>
                  <span className="text-slate-500 w-8 text-right">{z.workers}</span>
                </div>);
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
