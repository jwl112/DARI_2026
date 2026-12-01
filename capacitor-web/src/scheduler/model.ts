export const taskIds=['basic','story','remaining','identity','photo','evidence','coi','office','print','sign','pack','receipt','notice','submitted','language','record'] as const;
export type TaskId=typeof taskIds[number];
export type Phase='prepare'|'submit'|'interview';
export type Kind='submit'|'visit'|'interview'|'deadline';
export type Outcome='received'|'correction'|'completed'|'missed';
export type TaskState='todo'|'done'|'help'|'none'|'later';
export type LinkedTask={id:string;label?:string;done?:boolean};
export type Appointment={id:string;kind:Kind;title:string;date:string;time:string;place:string;room:string;origin:'plan'|'notice';note:string;tasks:LinkedTask[];outcome?:Outcome;actualDate?:string;resultNote?:string};
export type Workspace={version:1;events:Appointment[];tasks:Partial<Record<TaskId,TaskState>>;choices:Record<string,string>;draftRevision:string;receiptDate?:string};
export const presets:Record<Kind,TaskId[]>={submit:['print','sign','identity','photo'],visit:[],interview:['notice','submitted','language'],deadline:[]};
export const phases:Record<Phase,TaskId[][]>={prepare:[['basic','story','remaining'],['identity','photo','evidence'],['coi']],submit:[['print','sign'],['office','pack','receipt']],interview:[['notice','submitted'],['language','record']]};
export const blankWorkspace=():Workspace=>({version:1,events:[],tasks:{},choices:{},draftRevision:''});
export const workspaceKey=(owner:string)=>`dari.scheduler.workspace.v1.owner.${encodeURIComponent(owner)}`;
export const scopedLegacyKey=(base:string,owner:string)=>`${base}.owner.${encodeURIComponent(owner)}`;
export const isTask=(id:string):id is TaskId=>(taskIds as readonly string[]).includes(id);
export const taskDone=(s:Workspace,t:LinkedTask)=>isTask(t.id)?s.tasks[t.id]==='done':t.done===true;
export function setTask(s:Workspace,id:TaskId,value:TaskState):Workspace{return {...s,tasks:{...s.tasks,[id]:value}};}
export function toggleLinked(s:Workspace,eventId:string,id:string):Workspace{
 const e=s.events.find(x=>x.id===eventId),task=e?.tasks.find(t=>t.id===id);if(!task)return s;
 return isTask(id)?setTask(s,id,taskDone(s,task)?'todo':'done'):{...s,events:s.events.map(x=>x.id===eventId?{...x,tasks:x.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)}:x)};
}
export function validDate(value:string,empty=false){if(empty&&value==='')return true;if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const date=new Date(value+'T00:00:00Z');return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10)===value&&Number(value.slice(0,4))>=1900&&Number(value.slice(0,4))<=2100;}
export const validTime=(v:string)=>v===''||/^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const text=(x:unknown,n:number):x is string=>typeof x==='string'&&x.length<=n;
export function validWorkspace(value:unknown):value is Workspace{
 if(!value||typeof value!=='object')return false;const s=value as Workspace;
 if(s.version!==1||!Array.isArray(s.events)||s.events.length>1000||!s.tasks||typeof s.tasks!=='object'||!s.choices||typeof s.choices!=='object'||!text(s.draftRevision,100)||s.receiptDate!==undefined&&!validDate(s.receiptDate))return false;
 if(!Object.entries(s.tasks).every(([k,v])=>isTask(k)&&['todo','done','help','none','later'].includes(v)))return false;
 if(!Object.entries(s.choices).every(([k,v])=>text(k,100)&&text(v,100)))return false;
 const ids=new Set<string>();return s.events.every(e=>{
  if(!e||!text(e.id,100)||!e.id||ids.has(e.id)||!['submit','visit','interview','deadline'].includes(e.kind)||!text(e.title,120)||!e.title.trim()||!validDate(e.date,true)||!validTime(e.time)||!text(e.place,240)||!text(e.room,240)||!text(e.note,2000)||!['plan','notice'].includes(e.origin)||!Array.isArray(e.tasks)||e.tasks.length>100)return false;
  ids.add(e.id);const tasks=new Set<string>();if(!e.tasks.every(t=>{if(!t||!text(t.id,100)||!t.id||tasks.has(t.id)||!isTask(t.id)&&!text(t.label,200)||t.done!==undefined&&typeof t.done!=='boolean')return false;tasks.add(t.id);return true;}))return false;
  return (e.outcome===undefined||['received','correction','completed','missed'].includes(e.outcome)&&validDate(e.actualDate??''))&&(e.resultNote===undefined||text(e.resultNote,2000));
 });
}
type StorageReader=Pick<Storage,'getItem'>;
/** Read only this owner; never fall back to another owner, guest or unscoped legacy data. */
export function loadWorkspace(storage:StorageReader,owner:string):{state:Workspace;error:boolean;migrated:boolean}{
 try{
  const current=storage.getItem(workspaceKey(owner));if(current!==null){if(current.length>1500000)throw Error();const s:unknown=JSON.parse(current);if(!validWorkspace(s))throw Error();return {state:s,error:false,migrated:false};}
  const s=blankWorkspace();let migrated=false;
  const raw=storage.getItem(scopedLegacyKey('dari.scheduler.calendar.v1',owner));
  if(raw!==null){if(raw.length>1500000)throw Error();const old=JSON.parse(raw);if(old.version!==1||!Array.isArray(old.events)||old.events.length>1000)throw Error();
   s.events=old.events.map((e:{id:string;title:string;start:string;note:string;place?:string})=>{const d=new Date(e.start);if(!Number.isFinite(d.getTime()))throw Error();const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d);const get=(k:string)=>p.find(x=>x.type===k)?.value??'';return {id:e.id,kind:'visit',title:e.title,date:`${get('year')}-${get('month')}-${get('day')}`,time:`${get('hour')}:${get('minute')}`,place:e.place??'',room:'',note:e.note,origin:'plan',tasks:[]};});migrated=true;
  }
  const roadmap=storage.getItem(scopedLegacyKey('dari.procedure-roadmap.autosave.v1',owner));
  if(roadmap!==null){if(roadmap.length>1500000)throw Error();const old=JSON.parse(roadmap);if(old.schema!=='dari-roadmap-v2'||!old.docs||typeof old.docs!=='object')throw Error();for(const id of ['identity','photo','evidence'] as const){const v=old.docs[id];if(v!==undefined){if(!['todo','ready','none','help'].includes(v))throw Error();s.tasks[id]=v==='ready'?'done':v;}}migrated=true;}
  if(!validWorkspace(s))throw Error();return {state:s,error:false,migrated};
 }catch{return {state:blankWorkspace(),error:true,migrated:false};}
}
export function saveWorkspace(storage:Pick<Storage,'setItem'>,owner:string,s:Workspace){if(!validWorkspace(s))throw Error('INVALID_WORKSPACE');storage.setItem(workspaceKey(owner),JSON.stringify(s));}
export function recordOutcome(s:Workspace,id:string,outcome:Outcome,date:string,note:string):Workspace{
 if(!validDate(date)||note.length>2000)return s;const e=s.events.find(x=>x.id===id);if(!e||outcome==='received'&&e.kind!=='submit')return s;
 return {...s,...(outcome==='received'?{receiptDate:date,tasks:{...s.tasks,receipt:'done' as const}}:{}),events:s.events.map(x=>x.id===id?{...x,outcome,actualDate:date,resultNote:note}:x)};
}
/** A change invalidates checks for the old printed/translated version, not the applicant's text. */
export function reconcileDraft(s:Workspace,revision:string):Workspace{
 if(s.draftRevision===revision)return s;
 return {...s,draftRevision:revision,tasks:s.draftRevision?{...s.tasks,remaining:'todo',print:'todo',sign:'todo'}:s.tasks};
}
export function draftRevision(answers:Record<string,unknown>):string{
 const content=Object.entries(answers).sort(([a],[b])=>a.localeCompare(b)).map(([id,value])=>{
  if(!value||typeof value!=='object')return [id,value];const a=value as Record<string,unknown>;
  return [id,a.source,a.korean,a.language,a.targetLanguage??'ko',a.fieldValues];
 });
 let hash=2166136261;const input=JSON.stringify(content);for(let i=0;i<input.length;i++)hash=Math.imul(hash^input.charCodeAt(i),16777619);return (hash>>>0).toString(16);
}
export const koreanDay=(date=new Date())=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
export const dueDays=(date:string,today=koreanDay())=>Math.round((Date.parse(date+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000);
export function appointmentsByDate(s:Workspace){return s.events.filter(e=>e.date&&!e.outcome).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));}
