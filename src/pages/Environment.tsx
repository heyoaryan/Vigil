import { useState } from 'react';
import { Wind, Thermometer, Droplets, Cloud, AlertTriangle, TrendingUp } from 'lucide-react';

const SENSORS = [
  { id:'ENV-01', zone:'B-3', temp:67, humidity:42, gas:850, smoke:0.18, dust:320, status:'critical' },
  { id:'ENV-02', zone:'A-1', temp:41, humidity:55, gas:120, smoke:0.05, dust:180, status:'safe' },
  { id:'ENV-03', zone:'C-2', temp:54, humidity:38, gas:240, smoke:0.12, dust:260, status:'medium' },
  { id:'ENV-04', zone:'B-1', temp:59, humidity:48, gas:410, smoke:0.15, dust:290, status:'high' },
];
const ZONE_GRID = [
  {z:'A-1',s:'safe',t:41,g:120},{z:'A-2',s:'safe',t:38,g:90},{z:'A-3',s:'safe',t:40,g:100},
  {z:'B-1',s:'high',t:59,g:410},{z:'B-2',s:'medium',t:52,g:240},{z:'B-3',s:'critical',t:67,g:850},
  {z:'C-1',s:'safe',t:43,g:130},{z:'C-2',s:'medium',t:54,g:260},{z:'C-3',s:'safe',t:41,g:95},
];
const BREACH_LOG = [
  {time:'09:42',sensor:'ENV-01',metric:'Gas (MQ2)',   value:'850ppm',limit:'500ppm',action:'Ventilation activated',   ok:true},
  {time:'09:31',sensor:'ENV-04',metric:'Gas (MQ2)',   value:'410ppm',limit:'500ppm',action:'Warning issued',          ok:false},
  {time:'09:20',sensor:'ENV-01',metric:'Temperature', value:'67°C',  limit:'60°C',  action:'Cooling protocol engaged',ok:true},
  {time:'08:55',sensor:'ENV-04',metric:'Dust',        value:'290µg', limit:'250µg', action:'PPE reminder sent',       ok:false},
];
const LC:Record<string,string>  = {critical:'#dc2626',high:'#ea580c',medium:'#d97706',safe:'#059669'};
const LBg:Record<string,string> = {critical:'bg-red-50',high:'bg-orange-50',medium:'bg-amber-50',safe:'bg-emerald-50'};
const LBdr:Record<string,string>= {critical:'border-red-200',high:'border-orange-200',medium:'border-amber-200',safe:'border-emerald-200'};
const LTxt:Record<string,string>= {critical:'text-red-600',high:'text-orange-600',medium:'text-amber-600',safe:'text-emerald-600'};

function MiniSpark({ data, color }: {data:number[];color:string}) {
  const max=Math.max(...data); const min=Math.min(...data);
  const W=60; const H=24;
  const pts=data.map((v,i)=>`${(i/(data.length-1))*W},${H-((v-min)/((max-min)||1))*H}`).join(' ');
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
    <defs><linearGradient id={`mg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={color} stopOpacity="0.2"/><stop offset="100%" stopColor={color} stopOpacity="0"/>
    </linearGradient></defs>
    <polyline points={`${pts} ${W},${H} 0,${H}`} fill={`url(#mg-${color.replace('#','')})`} stroke="none"/>
    <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>);
}

function RadialGauge({value,max,color,label,unit}:{value:number;max:number;color:string;label:string;unit:string}) {
  const pct=Math.min(value/max,1); const R=26; const cx=32; const cy=32;
  const arc=2*Math.PI*R*pct; const total=2*Math.PI*R;
  return (<div className="flex flex-col items-center gap-1">
    <svg width={64} height={64} viewBox="0 0 64 64">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#f1f5f9" strokeWidth="5"/>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={color} strokeWidth="5"
        strokeLinecap="round" strokeDasharray={`${arc} ${total}`} transform={`rotate(-90 ${cx} ${cy})`}
        style={{filter:`drop-shadow(0 0 3px ${color}50)`,transition:'stroke-dasharray 1s ease-out'}}/>
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fill={color}
        fontSize="10" fontWeight="700" style={{fontFamily:'Inter'}}>{value}</text>
    </svg>
    <span className="text-[9px] text-slate-400">{label}</span>
    <span className="text-[9px] text-slate-300">{unit}</span>
  </div>);
}

const SUMMARY_CARDS = [
  {icon:Thermometer,label:'Avg Temperature',  value:'55',unit:'°C',   status:'medium',data:[40,45,52,48,58,62,67]},
  {icon:Droplets,   label:'Avg Humidity',      value:'46',unit:'%',    status:'safe',  data:[50,48,45,52,42,44,46]},
  {icon:Wind,       label:'Gas Concentration', value:'405',unit:'ppm', status:'high',  data:[120,180,240,310,380,410,850]},
  {icon:Cloud,      label:'Dust Particulate',  value:'263',unit:'µg/m³',status:'medium',data:[180,200,220,240,260,280,320]},
];

export default function Environment() {
  const [selectedSensor, setSelectedSensor] = useState(SENSORS[0]);
  return (
    <div className="space-y-5 fade-up">
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-teal-50 border border-teal-200"><Wind size={14} className="text-teal-600"/></div>
          <h1 className="section-header">Environment Digital Twin</h1>
        </div>
        <p className="section-sub ml-9">Atmospheric &amp; ambient condition monitoring across all zones</p>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {SUMMARY_CARDS.map(({icon:Icon,label,value,unit,status,data})=>{
          const col=LC[status];
          return(<div key={label} className="card-glow p-4">
            <div className="flex items-start justify-between mb-2">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${LBg[status]} border ${LBdr[status]}`}><Icon size={13} style={{color:col}}/></div>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md uppercase ${LBg[status]} ${LTxt[status]} border ${LBdr[status]}`}>{status}</span>
            </div>
            <p className="label mt-2">{label}</p>
            <div className="flex items-end gap-1.5 mt-1">
              <span className="text-[22px] font-bold" style={{color:col}}>{value}</span>
              <span className="text-[11px] text-slate-400 mb-0.5">{unit}</span>
            </div>
            <div className="mt-2"><MiniSpark data={data} color={col}/></div>
          </div>);
        })}
      </div>
      <div className="grid grid-cols-5 gap-4">
        <div className="card-glow col-span-3 p-4">
          <p className="text-[13px] font-semibold text-slate-800 mb-3">Zone Environmental Map</p>
          <div className="grid grid-cols-3 gap-2" style={{height:260}}>
            {ZONE_GRID.map(({z,s,t,g})=>(
              <div key={z} className={`rounded-xl flex flex-col justify-between p-3 ${LBg[s]} border ${LBdr[s]} cursor-default hover:shadow-sm transition-all`}>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-slate-800">{z}</span>
                  <div className="w-2 h-2 rounded-full" style={{background:LC[s],animation:s==='critical'?'blink 1.2s ease-in-out infinite':undefined}}/>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Temp</span><span style={{color:LC[s]}}>{t}°C</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">Gas</span><span style={{color:LC[s]}}>{g}ppm</span>
                  </div>
                  <div className="h-1 rounded-full mt-1 bg-white/60">
                    <div className="h-1 rounded-full" style={{width:`${Math.min((g/1000)*100,100)}%`,background:LC[s]}}/>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-2 space-y-2">
          <p className="text-[13px] font-semibold text-slate-800">Sensor Stations</p>
          {SENSORS.map(sensor=>{
            const isActive=selectedSensor.id===sensor.id; const col=LC[sensor.status];
            return(<button key={sensor.id} onClick={()=>setSelectedSensor(sensor)}
              className={`w-full text-left p-3.5 rounded-xl transition-all border ${isActive?`${LBg[sensor.status]} ${LBdr[sensor.status]}`:'bg-white border-slate-200 hover:border-slate-300'}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full" style={{background:col,animation:sensor.status==='critical'?'blink 1.2s ease-in-out infinite':undefined}}/>
                  <span className="text-[12px] font-semibold text-slate-800 mono">{sensor.id}</span>
                  <span className="text-[10px] text-slate-400">Zone {sensor.zone}</span>
                </div>
                <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-white border ${LBdr[sensor.status]} ${LTxt[sensor.status]}`}>{sensor.status}</span>
              </div>
              <div className="grid grid-cols-4 gap-1 text-[10px]">
                {[{k:'Temp',v:`${sensor.temp}°`},{k:'Hum',v:`${sensor.humidity}%`},{k:'Gas',v:`${sensor.gas}`},{k:'Dust',v:`${sensor.dust}`}].map(({k,v})=>(
                  <div key={k} className="text-center p-1.5 rounded-lg bg-white border border-slate-100">
                    <p className="text-slate-400">{k}</p><p className="text-slate-600 font-semibold mt-0.5">{v}</p>
                  </div>
                ))}
              </div>
            </button>);
          })}
          <div className="p-3 rounded-xl bg-white border border-slate-200">
            <p className="text-[10px] text-slate-400 mb-3">{selectedSensor.id} Gauges</p>
            <div className="grid grid-cols-4 gap-1">
              <RadialGauge value={selectedSensor.temp}     max={100} color={LC[selectedSensor.temp>60?'critical':'safe']} label="Temp" unit="°C"/>
              <RadialGauge value={selectedSensor.humidity} max={100} color="#0891b2" label="Hum" unit="%"/>
              <RadialGauge value={Math.round(selectedSensor.gas/10)} max={100} color={LC[selectedSensor.status]} label="Gas" unit="×10"/>
              <RadialGauge value={Math.round(selectedSensor.dust/5)} max={100} color={LC[selectedSensor.dust>280?'medium':'safe']} label="Dust" unit="×5"/>
            </div>
          </div>
        </div>
      </div>
      <div className="card-glow p-4">
        <div className="flex items-center gap-2 mb-4"><AlertTriangle size={13} className="text-orange-500"/><p className="text-[13px] font-semibold text-slate-800">Threshold Breach Log</p></div>
        <div className="space-y-0">
          {BREACH_LOG.map((b,i)=>(
            <div key={i} className="grid grid-cols-12 gap-3 items-center py-2.5 border-b border-slate-100 last:border-0">
              <span className="mono text-[10px] text-slate-400 col-span-1">{b.time}</span>
              <span className="mono text-[10px] text-slate-500 col-span-2">{b.sensor}</span>
              <span className="text-[11px] text-slate-600 col-span-2">{b.metric}</span>
              <span className="text-[11px] font-semibold text-red-600 col-span-2">{b.value}</span>
              <span className="text-[10px] text-slate-400 col-span-2">lim {b.limit}</span>
              <span className={`text-[11px] col-span-3 flex items-center gap-1.5 ${b.ok?'text-emerald-600':'text-orange-600'}`}><TrendingUp size={10}/>{b.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
