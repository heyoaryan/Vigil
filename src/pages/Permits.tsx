import { useState } from 'react';
import { FileText, CheckCircle2, Clock, AlertTriangle, XCircle, Plus, Calendar, User, MapPin } from 'lucide-react';

const PERMITS=[
  {id:'PTW-0421',type:'Hot Work',      zone:'B-3',applicant:'Arjun K.', status:'active', issued:'09:00',expires:'17:00',risk:'high',    checks:{gas:true, ppe:false,attend:true}},
  {id:'PTW-0420',type:'Confined Space',zone:'A-2',applicant:'Ravi S.',  status:'active', issued:'08:00',expires:'16:00',risk:'critical', checks:{gas:true, ppe:true, attend:true}},
  {id:'PTW-0419',type:'Height Work',   zone:'C-2',applicant:'Meena D.', status:'pending',issued:'—',    expires:'—',    risk:'medium',   checks:{gas:false,ppe:true, attend:false}},
  {id:'PTW-0418',type:'Electrical',    zone:'B-1',applicant:'Khan A.',  status:'expired',issued:'07:00',expires:'15:00',risk:'high',     checks:{gas:false,ppe:true, attend:false}},
  {id:'PTW-0417',type:'Excavation',    zone:'C-1',applicant:'Jose M.',  status:'active', issued:'06:00',expires:'18:00',risk:'low',      checks:{gas:true, ppe:true, attend:true}},
];
const SC:Record<string,{icon:any;color:string;bg:string;border:string;label:string}>={
  active: {icon:CheckCircle2,color:'#059669',bg:'bg-emerald-50',border:'border-emerald-200',label:'Active'},
  pending:{icon:Clock,        color:'#d97706',bg:'bg-amber-50',  border:'border-amber-200',  label:'Pending'},
  expired:{icon:XCircle,      color:'#dc2626',bg:'bg-red-50',    border:'border-red-200',    label:'Expired'},
};
const RC:Record<string,string>={critical:'text-red-600',high:'text-orange-600',medium:'text-amber-600',low:'text-emerald-600'};
function allPassed(c:Record<string,boolean>){return Object.values(c).every(Boolean);}

export default function Permits(){
  const [selected,setSelected]=useState(PERMITS[0]);
  const s=selected; const StatusIcon=SC[s.status].icon;
  const passed=allPassed(s.checks);
  const passedCount=Object.values(s.checks).filter(Boolean).length;
  const totalChecks=Object.values(s.checks).length;
  return(
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-50 border border-emerald-200"><FileText size={14} className="text-emerald-600"/></div>
          <h1 className="section-header">Permit Intelligence</h1>
        </div>
        <p className="section-sub ml-9">AI-validated permit-to-work system with automated compliance checks</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {[{label:'Active',value:PERMITS.filter(p=>p.status==='active').length,color:'text-emerald-600',bg:'bg-emerald-50',bdr:'border-emerald-100'},
          {label:'Pending',value:PERMITS.filter(p=>p.status==='pending').length,color:'text-amber-600',bg:'bg-amber-50',bdr:'border-amber-100'},
          {label:'Expired',value:PERMITS.filter(p=>p.status==='expired').length,color:'text-red-600',bg:'bg-red-50',bdr:'border-red-100'},
          {label:'Compliance',value:'98%',color:'text-blue-600',bg:'bg-blue-50',bdr:'border-blue-100'},
        ].map(({label,value,color,bg,bdr})=>(
          <div key={label} className={`card-glow p-4 text-center ${bg} border ${bdr}`}>
            <p className={`text-[28px] font-bold ${color}`}>{value}</p><p className="label mt-1">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card-glow col-span-3 p-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[13px] font-semibold text-slate-800">All Permits</p>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-all">
              <Plus size={11}/> New Permit
            </button>
          </div>
          <div className="space-y-2">
            {PERMITS.map(p=>{
              const cfg=SC[p.status]; const Icon=cfg.icon; const isSelected=selected.id===p.id;
              return(<button key={p.id} onClick={()=>setSelected(p)}
                className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all border ${isSelected?`${cfg.bg} ${cfg.border}`:'bg-white border-slate-200 hover:border-slate-300'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-white border ${cfg.border}`}>
                  <Icon size={16} style={{color:cfg.color}}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[13px] font-semibold text-slate-800">{p.type}</span>
                    <span className="mono text-[9px] text-slate-400">{p.id}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1"><User size={8}/>{p.applicant}</span>
                    <span className="flex items-center gap-1"><MapPin size={8}/>Zone {p.zone}</span>
                    <span className="flex items-center gap-1"><Calendar size={8}/>{p.issued}–{p.expires}</span>
                  </div>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <div className={`text-[10px] font-bold ${RC[p.risk]}`}>{p.risk.toUpperCase()}</div>
                  <div className="flex gap-0.5 justify-end">
                    {Object.values(p.checks).map((ok,i)=>(<div key={i} className="w-1.5 h-1.5 rounded-sm" style={{background:ok?'#059669':'#dc2626'}}/>))}
                  </div>
                </div>
              </button>);
            })}
          </div>
        </div>
        <div className="col-span-2 space-y-3">
          <div className="card-glow p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <StatusIcon size={14} style={{color:SC[s.status].color}}/>
                  <p className="text-[15px] font-bold text-slate-800">{s.type}</p>
                </div>
                <p className="mono text-[10px] text-slate-400">{s.id}</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg border ${SC[s.status].bg} ${SC[s.status].border}`}
                style={{color:SC[s.status].color}}>{SC[s.status].label.toUpperCase()}</span>
            </div>
            <div className="space-y-2.5 text-[12px]">
              {[{k:'Applicant',v:s.applicant},{k:'Zone',v:`Zone ${s.zone}`},{k:'Issued',v:s.issued},{k:'Expires',v:s.expires}].map(({k,v})=>(
                <div key={k} className="flex justify-between items-center py-1.5 border-b border-slate-100">
                  <span className="text-slate-400">{k}</span><span className="text-slate-700 font-medium">{v}</span>
                </div>
              ))}
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Risk Level</span>
                <span className={`font-bold ${RC[s.risk]}`}>{s.risk.toUpperCase()}</span>
              </div>
            </div>
          </div>
          <div className="card-glow p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[13px] font-semibold text-slate-800">AI Compliance Checks</p>
              <span className="mono text-[11px] font-bold" style={{color:passed?'#059669':'#dc2626'}}>{passedCount}/{totalChecks}</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <svg width={56} height={56} viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="22" fill="none" stroke="#f1f5f9" strokeWidth="5"/>
                <circle cx="28" cy="28" r="22" fill="none" stroke={passed?'#059669':'#dc2626'} strokeWidth="5"
                  strokeLinecap="round" strokeDasharray={`${(passedCount/totalChecks)*2*Math.PI*22} ${2*Math.PI*22}`}
                  transform="rotate(-90 28 28)"/>
                <text x="28" y="28" textAnchor="middle" dominantBaseline="middle" fill={passed?'#059669':'#dc2626'}
                  fontSize="11" fontWeight="700" style={{fontFamily:'Inter'}}>{Math.round((passedCount/totalChecks)*100)}%</text>
              </svg>
              <div>
                <p className="text-[12px] font-semibold" style={{color:passed?'#059669':'#dc2626'}}>{passed?'All checks passed':'Compliance gaps'}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{passed?'Permit is valid':'Action required before work'}</p>
              </div>
            </div>
            <div className="space-y-2">
              {[{label:'Gas Test Completed',value:s.checks.gas},{label:'PPE Verified',value:s.checks.ppe},{label:'Standby Attendant',value:s.checks.attend}].map(({label,value})=>(
                <div key={label} className={`flex items-center justify-between p-2.5 rounded-xl border ${value?'bg-emerald-50 border-emerald-200':'bg-red-50 border-red-200'}`}>
                  <span className="text-[11px] text-slate-600">{label}</span>
                  {value?<CheckCircle2 size={14} className="text-emerald-500"/>:<XCircle size={14} className="text-red-500"/>}
                </div>
              ))}
            </div>
            <div className={`mt-3 flex items-center gap-2 p-2.5 rounded-xl border ${passed?'bg-emerald-50 border-emerald-200':'bg-red-50 border-red-200'}`}>
              {passed?<CheckCircle2 size={13} className="text-emerald-500 shrink-0"/>:<AlertTriangle size={13} className="text-red-500 shrink-0"/>}
              <span className={`text-[11px] font-medium ${passed?'text-emerald-700':'text-red-600'}`}>
                {passed?'Permit valid — all checks passed':'Compliance gaps — action required'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
