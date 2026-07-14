import { useState } from 'react';
import { GitBranch, Zap, Flame, Wind, Users, Building, AlertTriangle, Shield } from 'lucide-react';

type NodeDef={id:string;label:string;sublabel:string;type:'event'|'consequence';icon:any;x:number;y:number;level:string};
type EdgeDef={from:string;to:string;probability:number};

const NODES:NodeDef[]=[
  {id:'gas',     label:'Gas Leak',       sublabel:'850ppm',    type:'event',       icon:Wind,         x:80, y:60, level:'critical'},
  {id:'spark',   label:'Machine Spark',  sublabel:'M-07',      type:'event',       icon:Zap,          x:80, y:190,level:'high'},
  {id:'noPPE',   label:'No PPE',         sublabel:'3 workers', type:'event',       icon:Users,        x:80, y:320,level:'high'},
  {id:'fire',    label:'Flash Fire',     sublabel:'Zone B-3',  type:'consequence', icon:Flame,        x:290,y:90, level:'critical'},
  {id:'exposure',label:'Toxic Exposure', sublabel:'Inhalation',type:'consequence', icon:AlertTriangle,x:290,y:225,level:'high'},
  {id:'evac',    label:'Evac Failure',   sublabel:'Blocked',   type:'consequence', icon:Users,        x:290,y:360,level:'high'},
  {id:'casualty',label:'Casualties',     sublabel:'Fatalities',type:'consequence', icon:AlertTriangle,x:490,y:155,level:'critical'},
  {id:'damage',  label:'Asset Damage',   sublabel:'Plant loss',type:'consequence', icon:Building,     x:490,y:295,level:'high'},
];
const EDGES:EdgeDef[]=[
  {from:'gas',    to:'fire',     probability:72},{from:'gas',    to:'exposure',probability:85},
  {from:'spark',  to:'fire',     probability:68},{from:'noPPE',  to:'exposure',probability:80},
  {from:'noPPE',  to:'evac',     probability:45},{from:'fire',   to:'casualty',probability:65},
  {from:'fire',   to:'damage',   probability:90},{from:'exposure',to:'casualty',probability:55},
  {from:'evac',   to:'casualty', probability:70},
];
const LC:Record<string,string>={critical:'#dc2626',high:'#ea580c',medium:'#d97706',low:'#059669'};

function getNode(id:string){return NODES.find(n=>n.id===id)!;}

function DominoGraph({selected,onSelect}:{selected:string|null;onSelect:(id:string)=>void}) {
  const W=600; const H=420;
  const activeEdges=new Set<string>();
  if(selected) EDGES.forEach(e=>{if(e.from===selected||e.to===selected) activeEdges.add(`${e.from}-${e.to}`);});
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full absolute inset-0" style={{height:'100%'}}>
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#cbd5e1"/></marker>
        <marker id="arrow-active" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L8,3 z" fill="#dc2626"/></marker>
      </defs>
      {EDGES.map(e=>{
        const from=getNode(e.from); const to=getNode(e.to);
        const isActive=activeEdges.has(`${e.from}-${e.to}`);
        const cx1=from.x+50+(to.x-from.x)*0.4; const cy1=from.y+(to.y-from.y)*0.1;
        const cx2=from.x+(to.x-from.x)*0.6;    const cy2=to.y-(to.y-from.y)*0.1;
        const col=isActive?LC[from.level]:'#e2e8f0';
        const midX=(from.x+50+to.x)/2; const midY=(from.y+to.y)/2;
        return(<g key={`${e.from}-${e.to}`}>
          <path d={`M ${from.x+50} ${from.y} C ${cx1} ${cy1} ${cx2} ${cy2} ${to.x} ${to.y}`}
            fill="none" stroke={col} strokeWidth={isActive?2:1}
            markerEnd={isActive?'url(#arrow-active)':'url(#arrow)'}/>
          {isActive&&<text x={midX} y={midY-5} textAnchor="middle" fill={col} fontSize="9" style={{fontFamily:'Inter',fontWeight:700}}>{e.probability}%</text>}
        </g>);
      })}
      {NODES.map(n=>{
        const col=LC[n.level]; const isSelected=selected===n.id;
        return(<g key={n.id} onClick={()=>onSelect(n.id)} style={{cursor:'pointer'}}>
          {isSelected&&<rect x={n.x-6} y={n.y-22} width={112} height={60} rx="12" fill={col} opacity="0.06">
            <animate attributeName="opacity" values="0.06;0.14;0.06" dur="1.5s" repeatCount="indefinite"/>
          </rect>}
          <rect x={n.x} y={n.y-16} width={100} height={52} rx="8"
            fill="white" stroke={isSelected?col:'#e2e8f0'} strokeWidth={isSelected?1.5:1}
            style={{filter:isSelected?`drop-shadow(0 0 6px ${col}30)`:undefined}}/>
          <rect x={n.x+6} y={n.y-10} width={24} height={24} rx="5" fill={`${col}10`} stroke={`${col}25`} strokeWidth="1"/>
          <text x={n.x+36} y={n.y+2} fill="#475569" fontSize="9" fontWeight="700" style={{fontFamily:'Inter'}}>{n.label}</text>
          <text x={n.x+36} y={n.y+14} fill="#94a3b8" fontSize="8" style={{fontFamily:'Inter'}}>{n.sublabel}</text>
          <rect x={n.x+6} y={n.y+22} width={n.type==='event'?30:50} height={10} rx="3" fill={`${col}10`}/>
          <text x={n.x+21} y={n.y+30} textAnchor="middle" fill={col} fontSize="7" fontWeight="600" style={{fontFamily:'Inter'}}>{n.type==='event'?'cause':'effect'}</text>
        </g>);
      })}
    </svg>
  );
}

export default function DominoSim() {
  const [selected, setSelected] = useState<string|null>('gas');
  const selectedNode=selected?getNode(selected):null;
  const downstream=selected?EDGES.filter(e=>e.from===selected).map(e=>({...e,node:getNode(e.to)})):[];
  const upstream=selected?EDGES.filter(e=>e.to===selected).map(e=>({...e,node:getNode(e.from)})):[];
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-orange-50 border border-orange-200"><GitBranch size={14} className="text-orange-600"/></div>
          <h1 className="section-header">Domino Effect Simulator</h1>
        </div>
        <p className="section-sub ml-9">Cascading failure chain modeling — click any node to trace propagation</p>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card-glow col-span-3 p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13px] font-semibold text-slate-800">Causal Chain Graph</p>
            <div className="flex items-center gap-3 text-[10px]">
              {[['#dc2626','Cause'],['#059669','Effect']].map(([c,l])=>(
                <span key={l} className="flex items-center gap-1.5 text-slate-400"><span className="w-2 h-2 rounded-sm" style={{background:c}}/>{l}</span>
              ))}
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden bg-slate-50 border border-slate-200" style={{height:380}}>
            <DominoGraph selected={selected} onSelect={setSelected}/>
          </div>
        </div>
        <div className="col-span-2 space-y-3">
          {selectedNode&&(<>
            <div className="card-glow p-4">
              <p className="label mb-3">Selected Node</p>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border" style={{background:`${LC[selectedNode.level]}08`,borderColor:`${LC[selectedNode.level]}25`}}>
                  <selectedNode.icon size={16} style={{color:LC[selectedNode.level]}}/>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-slate-800">{selectedNode.label}</p>
                  <p className="text-[10px] text-slate-400">{selectedNode.sublabel} · {selectedNode.type}</p>
                </div>
              </div>
              <div className="px-3 py-2 rounded-lg text-[11px] border" style={{background:`${LC[selectedNode.level]}06`,borderColor:`${LC[selectedNode.level]}20`}}>
                <span style={{color:LC[selectedNode.level]}}>{selectedNode.level.toUpperCase()}</span>
                <span className="text-slate-400 ml-1.5">severity node</span>
              </div>
            </div>
            {downstream.length>0&&(
              <div className="card-glow p-4">
                <p className="label mb-3">Downstream Consequences</p>
                <div className="space-y-2">
                  {downstream.map(d=>(<button key={d.to} onClick={()=>setSelected(d.to)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left border bg-white border-slate-200 hover:border-slate-300 transition-all">
                    <d.node.icon size={13} style={{color:LC[d.node.level]}}/>
                    <span className="text-[11px] text-slate-700 flex-1">{d.node.label}</span>
                    <span className="mono text-[12px] font-bold" style={{color:LC[d.node.level]}}>{d.probability}%</span>
                  </button>))}
                </div>
              </div>
            )}
            {upstream.length>0&&(
              <div className="card-glow p-4">
                <p className="label mb-3">Upstream Causes</p>
                <div className="space-y-2">
                  {upstream.map(u=>(<button key={u.from} onClick={()=>setSelected(u.from)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left border bg-white border-slate-200 hover:border-slate-300 transition-all">
                    <u.node.icon size={13} style={{color:LC[u.node.level]}}/>
                    <span className="text-[11px] text-slate-600 flex-1">{u.node.label}</span>
                    <span className="text-[11px] text-slate-400">{u.probability}%</span>
                  </button>))}
                </div>
              </div>
            )}
            <div className="card-glow p-4 bg-blue-50 border-blue-200">
              <div className="flex items-center gap-2 mb-2"><Shield size={12} className="text-blue-500"/><p className="text-[11px] font-semibold text-blue-600">Intervention Insight</p></div>
              <p className="text-[11px] text-slate-600">Cutting the chain at <span className="text-slate-800 font-semibold">{selectedNode.label}</span> reduces downstream casualty probability by <span className="text-emerald-600 font-bold">~63%</span>.</p>
            </div>
          </>)}
        </div>
      </div>
    </div>
  );
}
