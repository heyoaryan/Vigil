import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Sparkles, Shield, Zap, AlertTriangle, Cpu, Bot } from 'lucide-react';

type Msg={role:'user'|'ai';text:string;time:string};

const SUGGESTIONS=[
  {text:'What is the current risk score?',       icon:Zap},
  {text:'Which zones need immediate attention?', icon:AlertTriangle},
  {text:"Summarize today's incidents",           icon:MessageSquare},
  {text:'What PPE violations were detected?',   icon:Shield},
  {text:'Machine M-07 status?',                 icon:Cpu},
];
const AI_RESPONSES:Record<string,string>={
  'risk score':'Current compound risk score is **74/100 — HIGH**.\n\nPrimary contributors:\n• Gas concentration Zone B-3: 850ppm (85% of threshold)\n• Machine M-07 vibration: 7.4mm/s\n• PPE compliance: only 62%\n\nI recommend immediate ventilation activation and M-07 inspection.',
  'zones':'Three zones require attention right now:\n\n🔴 **Zone B-3 — CRITICAL**\nActive gas leak at 850ppm. Evacuation recommended immediately.\n\n🟠 **Zone B-1 — HIGH**\nMachine M-05 temperature elevated (71°C) with rising vibration.\n\n🟡 **Zone C-2 — MEDIUM**\nDust particulate above threshold at 260µg/m³.',
  'incidents':"Today's incident summary (09:42 snapshot):\n\n• 09:42 — Gas threshold breach, Zone B-3 (**Critical**)\n• 09:31 — Machine M-07 vibration anomaly (**High**)\n• 09:20 — PPE violation, Entry Gate (**Medium**)\n• 09:05 — Unauthorized entry detected (**Medium**)\n\n2 critical · 1 high · 1 medium. 17 incidents prevented this month.",
  'ppe':'PPE compliance scan results:\n\n• **Helmet**: 89% (15 violations)\n• **Safety Vest**: 94% (8 violations)\n• **Goggles**: 72% (38 violations) ← needs action\n• **Gloves**: 81% (26 violations)\n\nOverall: **84%**. Goggle compliance is the biggest gap.',
  'm-07':'Machine M-07 — Hydraulic Press (Zone B-3):\n\n• Health: **42%** — CRITICAL\n• Temperature: **78°C**\n• Vibration: **7.4mm/s**\n• Predicted failure: **~72 hours** (87% probability)\n\n⚠️ **Recommendation: Stop and inspect immediately.**',
};
function getResponse(q:string):string{
  const ql=q.toLowerCase();
  for(const[k,v]of Object.entries(AI_RESPONSES)) if(ql.includes(k))return v;
  return "I can help with risk analysis, zone status, incident summaries, PPE compliance, and machine health.\n\nTry asking about:\n• Current risk score\n• Which zones need attention\n• Today's incidents\n• Machine M-07 status";
}
function now(){return new Date().toTimeString().slice(0,5);}

function MsgText({text}:{text:string}){
  return(<div className="space-y-1">{text.split('\n').map((line,i)=>{
    if(!line)return<div key={i} className="h-1"/>;
    return<p key={i} className="text-[12px] leading-relaxed"
      dangerouslySetInnerHTML={{__html:line.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')}}/>;
  })}</div>);
}

export default function SafetyGPT(){
  const [messages,setMessages]=useState<Msg[]>([
    {role:'ai',text:"Hello! I'm Safety GPT — your AI safety assistant with real-time access to sensor data, risk analysis, and incident logs.\n\nHow can I help keep the facility safe today?",time:now()},
  ]);
  const [input,setInput]=useState('');
  const [typing,setTyping]=useState(false);
  const endRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{endRef.current?.scrollIntoView({behavior:'smooth'});},[messages,typing]);
  const send=(text:string)=>{
    if(!text.trim())return;
    setMessages(m=>[...m,{role:'user',text,time:now()}]);
    setInput('');setTyping(true);
    setTimeout(()=>{setTyping(false);setMessages(m=>[...m,{role:'ai',text:getResponse(text),time:now()}]);},900+Math.random()*400);
  };
  return(
    <div className="space-y-4 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-50 border border-emerald-200"><MessageSquare size={14} className="text-emerald-600"/></div>
          <h1 className="section-header">Safety GPT</h1>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-200">AI</span>
        </div>
        <p className="section-sub ml-9">Conversational AI trained on your safety data — ask anything in plain English</p>
      </div>
      <div className="grid grid-cols-4 gap-4" style={{height:'calc(100vh - 220px)'}}>
        <div className="card-glow col-span-3 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
            <div className="relative">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-emerald-50 border border-emerald-200"><Bot size={15} className="text-emerald-600"/></div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white"/>
            </div>
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Safety GPT</p>
              <p className="text-[10px] text-emerald-600">Online · Live sensor context</p>
            </div>
          </div>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((m,i)=>{
              const isAI=m.role==='ai';
              return(<div key={i} className={`flex gap-3 ${isAI?'':'flex-row-reverse'}`}>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${isAI?'bg-emerald-100':'bg-blue-100'}`}>
                  {isAI?<Sparkles size={12} className="text-emerald-600"/>:<Shield size={12} className="text-blue-600"/>}
                </div>
                <div className={`max-w-[75%] space-y-1 ${isAI?'':'items-end flex flex-col'}`}>
                  <div className={`px-4 py-3 rounded-2xl ${isAI?'rounded-tl-sm bg-white border border-slate-200 text-slate-700':'rounded-tr-sm bg-blue-600 text-white'}`}>
                    <MsgText text={m.text}/>
                  </div>
                  <p className="text-[9px] text-slate-400 px-1">{m.time}</p>
                </div>
              </div>);
            })}
            {typing&&(<div className="flex gap-3">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0"><Sparkles size={12} className="text-emerald-600"/></div>
              <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-white border border-slate-200">
                <div className="flex gap-1.5 items-center h-4">
                  {[0,150,300].map(d=><div key={d} className="w-1.5 h-1.5 rounded-full bg-slate-300"
                    style={{animation:'bounce 0.8s ease-in-out infinite',animationDelay:`${d}ms`}}/>)}
                </div>
              </div>
            </div>)}
            <div ref={endRef}/>
          </div>
          {/* Input */}
          <div className="p-3 border-t border-slate-100 bg-white">
            <div className="flex items-center gap-2">
              <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(input)}
                placeholder="Ask about risk, incidents, zones, machines…" className="input-field flex-1 py-2.5 text-[12px]"/>
              <button onClick={()=>send(input)}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                style={{background:input.trim()?'#059669':'#f1f5f9',border:`1px solid ${input.trim()?'#d1fae5':'#e2e8f0'}`}}>
                <Send size={13} style={{color:input.trim()?'white':'#94a3b8'}}/>
              </button>
            </div>
          </div>
        </div>
        <div className="col-span-1 space-y-3 overflow-y-auto">
          <div className="card-glow p-3.5">
            <p className="label mb-2.5">Quick Prompts</p>
            <div className="space-y-1.5">
              {SUGGESTIONS.map(({text,icon:Icon})=>(
                <button key={text} onClick={()=>send(text)}
                  className="w-full flex items-start gap-2.5 p-2.5 rounded-xl text-left bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all">
                  <Icon size={11} className="text-slate-400 mt-0.5 shrink-0"/>
                  <span className="text-[11px] text-slate-500 leading-snug">{text}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="card-glow p-3.5">
            <div className="flex items-center gap-1.5 mb-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>
              <p className="text-[11px] font-semibold text-slate-800">Live Context</p>
            </div>
            <div className="space-y-2">
              {[{dot:'#dc2626',text:'Zone B-3 critical · 850ppm'},{dot:'#ea580c',text:'M-07 vibration anomaly'},{dot:'#d97706',text:'3 active permits'},{dot:'#2563eb',text:'142 workers on site'}].map(({dot,text})=>(
                <div key={text} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{background:dot}}/>
                  <span className="text-[10px] text-slate-500">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card-glow p-3.5">
            <p className="label mb-2.5">Model Info</p>
            <div className="space-y-1.5 text-[10px]">
              {[{k:'Model',v:'SafetyGPT-v2'},{k:'Context',v:'Live sensors'},{k:'Training',v:'2.4M events'},{k:'Latency',v:'~0.9s avg'}].map(({k,v})=>(
                <div key={k} className="flex justify-between">
                  <span className="text-slate-400">{k}</span>
                  <span className="text-slate-600 font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
