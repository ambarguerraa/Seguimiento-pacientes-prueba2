/* COSAM · Datos 100 % ficticios y deterministas para prototipo académico.
   Única fuente de verdad para fichas, tablas, alertas, conexiones y calendario.
   No cargar jamás datos clínicos reales en GitHub Pages. */
(function(){'use strict';
const YEAR=2026, CUTOFF='2026-11-30';
const pad=x=>String(x).padStart(2,'0');
const ID=n=>`P-${String(n).padStart(n<10?2:3,'0')}`;
const hash=text=>{let h=2166136261;for(const c of String(text)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const r=(key,max)=>hash(key)%max;
const fmtISO=iso=>{const [y,m,d]=iso.split('-');return `${d}/${m}/${y}`};
const isoDate=(y,m,d)=>`${y}-${pad(m)}-${pad(d)}`;
const base=new Date(CUTOFF+'T12:00:00Z');
const backDays=(days)=>{const d=new Date(base.getTime()-days*86400000);return d.toISOString().slice(0,10)};
const ageOverrides={1:22,2:30,12:29,24:21,34:33,51:38,70:46,81:27,83:32};
const waitOverrides={1:20,2:24,8:56,12:90,24:74,34:42,51:63,70:58,81:82,83:49};
const assignedOrder=[24,51,12,83,81,70,34,8,42,65];
const assignedSet=new Set(assignedOrder);
// 128 registros de espera, 96 con seguimiento, 10 de esos asignados.
const trackedSet=new Set(Array.from({length:96},(_,i)=>i+2));
const disconnections={70:'Pulsera sin conexión',34:'Compañero sin conexión',8:'Ambos dispositivos sin conexión'};
const specialStatus={24:'REVISIÓN PENDIENTE',51:'ALERTA ACTIVA',12:'REVISIÓN PENDIENTE',83:'SEGUIMIENTO PENDIENTE',81:'REVISIÓN PENDIENTE',70:'SIN CONEXIÓN',34:'SIN CONEXIÓN',8:'SIN CONEXIÓN',42:'EN SEGUIMIENTO',65:'EN SEGUIMIENTO'};
const cities=['CESFAM X','CESFAM Norte','CESFAM Sur'];
const patients=Array.from({length:128},(_,idx)=>{
 const n=idx+1, id=ID(n), assigned=assignedSet.has(n), tracked=trackedSet.has(n);
 const waitDays=waitOverrides[n]??(17+r(`wait:${n}`,117));
 const facility=(n<=2||assigned)?'CESFAM X':cities[r(`centro:${n}`,3)];
 const status=assigned?(specialStatus[n]||'EN SEGUIMIENTO'):(tracked?'CON SEGUIMIENTO':'EN ESPERA');
 const connection=disconnections[n]||null;
 const level=status==='ALERTA ACTIVA'||connection?'red':status==='REVISIÓN PENDIENTE'||status==='SEGUIMIENTO PENDIENTE'?'orange':'purple';
 return Object.freeze({id,n,name:`Paciente ${String(n).padStart(n<=9?2:3,'0')}`,age:ageOverrides[n]??(18+r(`edad:${n}`,52)),days:waitDays,referral:backDays(waitDays),region:facility,status,level,assigned,tracked,waiting:true,connection,professional:assigned?'Equipo de salud mental':'Equipo de lista de espera',lastRecord:connection?'28/11/2026':'30/11/2026',identity:'Reservada · simulación'});
});
const byId=new Map(patients.map(p=>[p.id,p]));
function getPatient(raw){if(!raw)return byId.get(ID(24));const n=Number(String(raw).replace(/[^0-9]/g,''));return byId.get(ID(n))||null}
const assigned=assignedOrder.map(n=>getPatient(ID(n)));
const disconnected=[70,34,8].map(n=>getPatient(ID(n)));
const notifications=[
 {id:'N-051',patientId:ID(51),label:'ALERTA ACTIVA',classification:'urgent',date:'2026-11-30',time:'14:32',priority:'URGENTE',title:'Solicitud directa de ayuda',description:'Requiere aplicar el protocolo clínico correspondiente.'},
 {id:'N-024',patientId:ID(24),label:'CRISIS REGISTRADA',classification:'crisis',date:'2026-11-26',time:'12:30',priority:'PRIORITARIO',title:'Episodios repetidos',description:'Se registraron varios episodios durante el día.'},
 {id:'N-012',patientId:ID(12),label:'REVISIÓN PENDIENTE',classification:'pending',date:'2026-11-20',time:'08:30',priority:'REVISIÓN',title:'Revisión pendiente',description:'Verificar seguimiento asignado.'}
];
const alerts=[
 {...notifications[0],id:'A-051'},
 {id:'A-083',patientId:ID(83),label:'SEGUIMIENTO PENDIENTE',classification:'urgent',date:'2026-11-29',time:'18:40',priority:'PRIORITARIO',title:'Aumento de episodios registrados',description:'Revisar informe.'},
 {...notifications[1],id:'A-024'}
];
const monthNames=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const cache=new Map();
function monthRecords(patientId, year,month){
 const p=getPatient(patientId);if(!p||year<2020||year>2035||month<1||month>12)return null;
 const key=`${p.id}:${year}:${month}`;if(cache.has(key))return cache.get(key);
 const count=new Date(Date.UTC(year,month,0)).getUTCDate();
 const heavyCount=12+r(`dias-naranja:${key}`,7); // 12 a 18 dias naranjas / mes
 const ranking=Array.from({length:count},(_,i)=>i+1).sort((a,b)=>r(`prioridad:${key}:${b}`,1000000)-r(`prioridad:${key}:${a}`,1000000));
 const orange=new Set(ranking.slice(0,heavyCount));
 // Los episodios usados en alertas del prototipo tambien existen en el calendario.
 const forced=year===2026&&month===11?(p.id===ID(24)?[17,26]:p.id===ID(83)?[29]:[]):[];
 forced.forEach(day=>{if(!orange.has(day)){let remove=[...orange].reverse().find(n=>!forced.includes(n));orange.delete(remove);orange.add(day)}});
 const entries={};
 for(let day=1;day<=count;day++){
  const colored=orange.has(day);
  const nCrises=colored?5+r(`episodios-altos:${key}:${day}`,3):r(`episodios-bajos:${key}:${day}`,3); // 0, 1 o 2
  // Una sola generacion determinista para todas las vistas: hora ordenada y distinta.
  const times=Array.from({length:nCrises},(_,i)=>{
   const minutes=7*60+i*125+r(`hora:${key}:${day}:${i}`,96);
   return `${pad(Math.floor(minutes/60))}:${pad(minutes%60)}`;
  }).sort();
  if(p.id===ID(24)&&year===2026&&month===11&&day===26&&times.length){times[0]='12:30';times.sort()}
  const iso=isoDate(year,month,day);
  entries[day]=Object.freeze({day,date:iso,orange:colored,count:nCrises,crises:Object.freeze(times.map((time,index)=>Object.freeze({label:`Crisis ${index+1}`,time}))) });
 }
 const result=Object.freeze({patientId:p.id,year,month,days:count,orangeDays:orange.size,entries:Object.freeze(entries)});
 cache.set(key,result);return result;
}
function daily(patientId,year,month,day){return monthRecords(patientId,year,month)?.entries[day]||null}
function countBetween(patientId,startISO,endISO){let sum=0,days=0,heavy=0;const start=new Date(startISO+'T12:00:00Z'),end=new Date(endISO+'T12:00:00Z');for(let dt=new Date(start);dt<=end;dt.setUTCDate(dt.getUTCDate()+1)){let rec=daily(patientId,dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate());if(rec){sum+=rec.count;days++;heavy+=Number(rec.orange)}}return {sum,days,heavy};}
function recentDays(patientId,count,endISO=CUTOFF){const end=new Date(endISO+'T12:00:00Z'),result=[];for(let i=count-1;i>=0;i--){const dt=new Date(end.getTime()-i*86400000);result.push(daily(patientId,dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()))}return result;}
// Invariante de diseno para poder comprobar el catalogo en el navegador.
window.COSAM_DATA=Object.freeze({YEAR,CUTOFF,patients,assigned,disconnected,notifications,alerts,monthNames,getPatient,monthRecords,daily,countBetween,recentDays,fmtISO,ID});
})();
