// Run in the target root. Read-only unless an explicit transition is requested.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const file = '.risalyze/state.json';
const order = ['brief','prd','srs','architecture','design'];
const sum = text => createHash('sha256').update(text.replace(/\r\n/g,'\n')).digest('hex');
const catalog = JSON.parse(fs.readFileSync(new URL('./catalog.json',import.meta.url)));
const audit = fileURLToPath(new URL('../skills/risalyze-spec-auditor/scripts/audit-specs.mjs',import.meta.url));
const check = (ok,message)=>{ if (!ok) throw Error(message); };

function run([cmd='status',key,version,...rest]) {
  if (cmd==='context') {
    const paths = ['AGENTS.md','workflows/risalyze.md',...fs.readdirSync('.agents/rules').filter(x=>x.endsWith('.md')).map(x=>'rules/'+x)];
    const names = Object.keys(catalog).filter(id=>catalog[id].includes(key));
    check(names.length,'Unknown phase');
    for (const name of names) paths.push('skills/risalyze-'+name+'/SKILL.md');
    let tokenizer;
    try { tokenizer=createRequire(import.meta.url)('js-tiktoken').getEncoding('o200k_base'); }
    catch (err) { if (err.code!=='MODULE_NOT_FOUND') throw err; }
    let bytes=0, tokens=0;
    const files = [...new Set([...paths.map(f=>f==='AGENTS.md'?f:'.agents/'+f),...[version,...rest].filter(Boolean)])];
    for (const rel of files) {
      const size=fs.statSync(rel).size;
      const count=tokenizer?.encode(fs.readFileSync(rel,'utf8'),[],[]).length;
      if (tokenizer) tokens+=count;
      console.log(size,rel,...(tokenizer?[count+' tokens']:[]));
      bytes+=size;
    }
    console.log('Bytes (phase candidates plus supplied files):',bytes);
    if (tokenizer) console.log('o200k_base text tokens:',tokens);
    return;
  }
  const raw = fs.readFileSync(file,'utf8');
  const s = JSON.parse(raw.replace(/^\uFEFF/,''));
  const docs = s.documents;
  const now = new Date().toISOString();
  const digest = id => sum(fs.readFileSync(docs[id].path,'utf8'));
  const current = id => docs[id]?.status==='approved' && fs.existsSync(docs[id].path) && docs[id].digest===digest(id);
  const i = order.indexOf(key);
  const doc = docs[key];
  const decision = rest.join(' ').trim();
  check(['1.0.0','1.1.0'].includes(s.schema_version),'Unsupported state schema');
  const discoverySignature = () => sum(JSON.stringify([s.stack_profile,s.methodology,s.discovery.requirements,s.discovery.clarifications,s.discovery.assumptions]));
  const confirmed = () => s.discovery.status==='confirmed' && s.discovery.baseline===discoverySignature();
  if (cmd==='status') {
    const pending = order.find(id=>!current(id));
    const next = s.schema_version==='1.0.0' ? 'review migration' :
      !current('brief') ? 'brief' : !confirmed() ? 'discovery' : pending || 'review implementation and evidence';
    return console.log(JSON.stringify({next,workflow:s.workflow,documents:docs},null,2));
  }
  if (cmd==='migrate') {
    if (s.schema_version==='1.1.0') return console.log('Already at 1.1.0');
    const backup=file+'.v1.bak';
    if (fs.existsSync(backup)) check(fs.readFileSync(backup,'utf8')===raw,'Review the existing legacy backup first');
    else fs.writeFileSync(backup,raw,{flag:'wx'});
    s.schema_version='1.1.0';
    s.workflow={mode:'brownfield',ui_source:'undecided',checkpoint:null};
    s.discovery.status='pending';
    s.history ??= [];
    for (const id of order) if (docs[id]?.status==='approved') {
      s.history.push({id,previous:docs[id],reason:'legacy approval needs review'});
      docs[id]={...docs[id],status:'outdated',approved_at:null};
    }
  } else {
    check(s.schema_version==='1.1.0','Run migrate after reviewing legacy state');
    if (cmd==='checkpoint') {
      check(Object.values(catalog).flat().includes(key) && version,'checkpoint PHASE "next task"');
      s.workflow.checkpoint={phase:key,next:[version,...rest].join(' '),at:now};
    } else if (cmd==='confirm') {
      check(current('brief') && s.stack_profile?.preset && s.stack_profile.preset!=='undecided','Confirm brief and select stack first');
      const presets=JSON.parse(fs.readFileSync(new URL('../skills/risalyze-onboarding/resources/presets.json',import.meta.url)));
      check(Object.hasOwn(presets,s.stack_profile.preset),'Select a known stack or custom');
      if (s.stack_profile.preset==='custom') {
        check(['frontend','backend','database','deployment'].every(k=>s.stack_profile[k]?.trim() && !/^TBD/i.test(s.stack_profile[k])),'Complete custom stack decisions (use N/A where appropriate)');
      }
      check(key && !s.discovery.clarifications.some(q=>q.blocking && !q.answer?.trim()),'Resolve blockers and supply decision');
      check(!s.discovery.assumptions.some(a=>a.blocking && a.status!=='confirmed'),'Resolve blocking assumptions');
      const signature=discoverySignature();
      if (s.discovery.baseline!==signature) {
        for (const id of order.slice(1)) if (docs[id].version) {
          docs[id].status='outdated';
          docs[id].approved_at=null;
        }
        delete s.evidence;
      }
      s.discovery.baseline=signature;
      s.discovery.status='confirmed';
      s.workflow.checkpoint=null;
      s.history.push({id:'discovery',decision:[key,version,...rest].filter(Boolean).join(' '),at:now});
    } else {
      check(i>=0 && doc,'Expected brief, prd, srs, architecture or design');
      check(order.slice(0,i).every(current),'Upstream missing, modified or unapproved');
      check(!i || confirmed(),'Confirm discovery first');
      if (cmd==='draft') {
        const hash = digest(key);
        check(!version,'Use draft DOCUMENT');
        if (doc.status==='draft' && doc.draft_digest===hash) return console.log('Draft unchanged');
        doc.status='draft';
        doc.version++;
        doc.updated_at=now;
        doc.draft_digest=hash;
        doc.approved_at=null;
        delete doc.digest;
        doc.based_on=Object.fromEntries(order.slice(0,i).map(id=>[id,docs[id].version]));
        if (!i) s.discovery.status='pending';
        for (const id of order.slice(i+1)) {
          if (docs[id].version || fs.existsSync(docs[id].path)) {
            docs[id].status='outdated';
            docs[id].approved_at=null;
          }
        }
        delete s.evidence;
        s.workflow.checkpoint=null;
      } else if (cmd==='approve') {
        check(decision && doc.status==='draft' && Number(version)===doc.version,'approve DOCUMENT VERSION "user decision"');
        check(doc.draft_digest===digest(key),'Content changed. Record and review the new draft.');
        const result=spawnSync(process.execPath,[audit,'--mode','approval','--stage',key,'--strict'],{stdio:'inherit'});
        check(result.status===0 && digest(key)===doc.draft_digest,'Review audit and content before approval');
        doc.status='approved';
        doc.approved_at=now;
        doc.digest=doc.draft_digest;
        s.history.push({id:key,version:doc.version,digest:doc.digest,decision,at:now});
        s.workflow.checkpoint=null;
      } else throw Error('Unknown command');
    }
  }
  const tmp=path.join('.risalyze','state.'+process.pid+'.tmp');
  check(fs.readFileSync(file,'utf8')===raw,'State changed. Reload first.');
  fs.writeFileSync(tmp,JSON.stringify(s,null,2)+'\n',{flag:'wx'});
  fs.renameSync(tmp,file);
  console.log(cmd,key??'',doc?.version??'');
}
try { run(process.argv.slice(2)); }
catch (error) { console.error(error.message); process.exitCode=1; }
