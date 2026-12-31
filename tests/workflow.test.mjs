import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {test} from 'node:test';
import {stripVTControlCharacters} from 'node:util';

const root = process.cwd();
const bin = '.agents/skills/risalyze-onboarding/scripts/init-project';
const auditor = '.agents/skills/risalyze-spec-auditor/scripts/audit-specs.mjs';
const stateTool = '.agents/workflows/state.mjs';
const node = process.execPath;

function run(cwd,command,args,ok=true) {
  const r=spawnSync(command,args,{cwd,encoding:'utf8',timeout:30000});
  if (r.error) throw r.error;
  const out=stripVTControlCharacters(r.stdout+r.stderr);
  assert.equal(r.status===0,ok,args.join(' ')+'\n'+out);
  return out;
}
function workspace(t) {
  const parent=path.resolve('.risalyze/cache');
  fs.mkdirSync(parent,{recursive:true});
  const dir=fs.mkdtempSync(path.join(parent,'test-'));
  t.after(()=>{
    assert.equal(path.dirname(dir),parent);
    assert.match(path.basename(dir),/^test-[\w-]+$/);
    fs.rmSync(dir,{recursive:true,force:true});
  });
  const app=path.join(dir,'Demo app');
  const file=f=>path.join(app,f);
  const get=f=>fs.readFileSync(file(f),'utf8');
  const put=(f,v)=>fs.writeFileSync(file(f),v);
  const state='.risalyze/state.json';
  const read=()=>JSON.parse(get(state));
  const edit=fn=>{const s=read();fn(s);put(state,JSON.stringify(s,null,2));};
  const init=(args=[],ok=true)=>run(root,node,[bin+'.mjs',app,...args],ok);
  const action=(args,ok=true)=>run(app,node,[stateTool,...args],ok);
  const audit=(args=[],ok=true)=>run(app,node,[auditor,'--strict',...args],ok);
  return {app,get,put,read,edit,init,action,audit,file};
}

test('preview, init, upgrade, conflicts and state preservation',t=>{
  const {app,init,get,put,read,edit,audit,file}=workspace(t);
  init(['--dry-run']);
  init(['--stack','typo'],false);
  init(['--force'],false);
  assert.ok(!fs.existsSync(app));
  init(['--mode','brownfield','--name','A&B / Demo','--stack','astro']);
  assert.equal(read().workflow.mode,'brownfield');
  assert.match(get('docs/specs/brief.md'),/A&B \/ Demo/);
  assert.doesNotMatch(get('docs/specs/brief.md'),/{{/);
  assert.equal(fs.readdirSync(file('.agents/skills')).length,15);
  for (const f of ['CLAUDE.md','GEMINI.md','.agents/templates/PRD.template.md']) assert.ok(fs.existsSync(file(f)));
  assert.match(init(),/operations: 0/);
  audit(['--mode','setup']);
  assert.match(audit(['--mode','implementation'],false),/gating_violation/);
  audit(['--bogus'],false);
  put('.agents/skills.json','custom');
  put('.agents/custom.md','custom');
  put('docs/specs/brief.md','custom');
  edit(s=>{s.documents.prd.status='approved';});
  const before=read();
  assert.match(init(['--upgrade']),/KEEP/);
  assert.deepEqual(read(),before);
  for (const f of ['.agents/skills.json','.agents/custom.md','docs/specs/brief.md']) assert.equal(get(f),'custom');
  assert.match(audit([],false),/missing_document/);
  put('docs/specs/PRD.md','');
  assert.match(audit([],false),/missing_document/);
  put('docs/specs/PRD.md',Array.from({length:20},(_,i)=>'## '+(i+1)+'. X').join('\n'));
  assert.match(audit([],false),/empty_section/);
});

test('PowerShell and Bash wrapper parity',t=>{
  const {app,read,get}=workspace(t);
  const win=process.platform==='win32';
  const args=['--stack','astro','--name','A&B','--runtime','codex'];
  const psArgs=['-NoProfile','-NonInteractive','-File',bin+'.ps1','-TargetPath',app,...args];
  try {
    run(root,'pwsh',psArgs);
  } catch (error) {
    if (!win || error.code!=='ENOENT') throw error;
    // Restrict the policy override to this child running the local test wrapper.
    run(root,'powershell.exe',['-ExecutionPolicy','RemoteSigned',...psArgs]);
  }
  const bashApp=app+' Bash';
  run(root,win ? path.join(process.env.ProgramFiles,'Git/bin/bash.exe') : 'bash',
    [bin+'.sh',bashApp.replaceAll('\\','/'),...args]);
  const a=read(), b=JSON.parse(fs.readFileSync(path.join(bashApp,'.risalyze/state.json')));
  a.documents.brief.updated_at=b.documents.brief.updated_at;
  assert.deepEqual(a,b);
  assert.equal(a.runtime,'codex');
  for (const target of [app,bashApp]) {
    assert.ok(fs.existsSync(path.join(target,'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(target,'.agents/workflows/risalyze.md')));
    const skills=path.join(target,'.agents/skills');
    assert.equal(fs.readdirSync(skills).length,15);
    for (const id of fs.readdirSync(skills)) assert.ok(fs.existsSync(path.join(skills,id,'SKILL.md')));
    for (const adapter of ['CLAUDE.md','GEMINI.md']) assert.ok(!fs.existsSync(path.join(target,adapter)));
  }
  assert.equal(get('docs/specs/brief.md'),fs.readFileSync(path.join(bashApp,'docs/specs/brief.md'),'utf8'));
});

test('legacy migration retains history, is repeatable and requires review',t=>{
  const {init,edit,read,action,get}=workspace(t);
  init();
  edit(s=>{s.schema_version='1.0.0';delete s.workflow;delete s.history;s.documents.prd.status='approved';});
  action(['migrate']);
  const migrated=read();
  assert.equal(migrated.documents.prd.status,'outdated');
  assert.equal(JSON.parse(get('.risalyze/state.json.v1.bak')).documents.prd.status,'approved');
  action(['migrate']);
  assert.deepEqual(read(),migrated);
});

test('ordered approvals, exact RTM links, evidence and upstream revision recovery',t=>{
  const {init,action,audit,read,edit,get,put}=workspace(t);
  init(['--stack','astro']);
  const draft=k=>action(['draft',k]);
  const approve=k=>action(['approve',k,String(read().documents[k].version),'fixture approval']);
  const save=(key,text)=>put(read().documents[key].path,text);
  const body=(n,parts={})=>Array.from({length:n},(_,i)=>
    '## '+(i+1)+'. Bagian\n'+(parts[i+1]||'Skenario pengujian reservasi '+(i+1))).join('\n');
  action(['checkpoint','0','confirm scope']);
  assert.equal(read().workflow.checkpoint.phase,'0');
  save('brief','Studio booking');
  draft('brief');
  action(['approve','brief','99','stale decision'],false);
  approve('brief');
  edit(s=>{s.discovery.requirements=[{key:'REQ-001',priority:'Must Have'}];});
  action(['confirm','booking only']);
  save('prd',body(20,{9:'REQ-001 Booking'}));
  draft('prd');
  save('prd',body(20,{9:'REQ-001 Book studio'}));
  action(['approve','prd','1','stale'],false);
  draft('prd');
  approve('prd');
  save('architecture',body(16));
  assert.match(audit([],false),/gating_violation/);
  const srs=(id,rule='SISTEM HARUS menyimpan reservasi',where=21)=>body(22,{
    6:'| FR-001 | '+rule+' |', 7:'NFR-001 CLS = 0',
    [where]:'| '+id+' | FR-001 | /booking | T-01 |\n| '+id+' | NFR-001 | /booking | T-02 |'
  });
  const srsAudit=['--mode','approval','--stage','srs'];
  save('srs',srs('REQ-0010'));
  draft('srs');
  assert.match(audit(srsAudit,false),/orphan_requirement/);
  save('srs',srs('REQ-001','SISTEM HARUS menyimpan reservasi',20));
  assert.match(audit(srsAudit,false),/orphan_requirement/);
  save('srs',srs('REQ-001','Save'));
  assert.match(audit(srsAudit,false),/ears_missing_modal/);
  save('srs',srs('REQ-001'));
  draft('srs');
  approve('srs');
  draft('architecture');
  approve('architecture');
  save('design',body(16,{11:'transform opacity CLS = 0 prefers-reduced-motion'}));
  draft('design');
  approve('design');
  audit();
  audit(['--mode','implementation']);
  const release=['--mode','release','--revision','fixture-build'];
  assert.match(audit(release,false),/missing_evidence/);
  put('fixture.txt','Synthetic test only');
  edit(s=>{s.evidence={revision:'fixture-build',design_version:s.documents.design.version,
    checks:Object.fromEntries(['build','lighthouse','accessibility','T-01','T-02'].map(id=>[id,{status:'pass',path:'fixture.txt'}]))};});
  audit(release);
  put('fixture.txt','');
  assert.match(audit(release,false),/missing_evidence/);
  put('fixture.txt','Fixture restored');
  assert.match(audit([...release.slice(0,-1),'other'],false),/stale_evidence/);
  save('prd',get('docs/specs/PRD.md')+'\nUpdated scope');
  assert.match(audit([],false),/stale_approval/);
  draft('prd');
  assert.equal(read().documents.design.status,'outdated');
  approve('prd');
  assert.equal(JSON.parse(action(['status'])).next,'srs');
  assert.ok(!read().evidence);
  assert.match(audit(release,false),/outdated_srs/);
});

test('all ten shared presets render complete briefs and seven modes persist',t=>{
  const {app}=workspace(t);
  const presets=JSON.parse(fs.readFileSync(path.join(bin,'../../resources/presets.json')));
  const modes=['greenfield','brownfield','feature','redesign','migration','optimization','audit'];
  assert.equal(Object.keys(presets).length,10);
  for (const [i,name] of Object.keys(presets).entries()) {
    const target=app+i;
    const mode=modes[i%modes.length];
    run(root,node,[bin+'.mjs',target,'--runtime','antigravity','--stack',name,'--mode',mode]);
    const state=JSON.parse(fs.readFileSync(path.join(target,'.risalyze/state.json')));
    assert.deepEqual(state.stack_profile,presets[name]);
    assert.equal(state.workflow.mode,mode);
    assert.doesNotMatch(fs.readFileSync(path.join(target,'docs/specs/brief.md'),'utf8'),/{{/);
  }
});

test('upgrade refreshes only unmodified managed content and dry-run writes nothing',t=>{
  const {init,put,get,read}=workspace(t);
  init(['--runtime','antigravity']);
  const original=get('AGENTS.md');
  const manifest='.risalyze/installed.json';
  const tracked=JSON.parse(get(manifest));
  put('AGENTS.md','legacy version');
  tracked['AGENTS.md']=createHash('sha256').update('legacy version').digest('hex');
  put(manifest,JSON.stringify(tracked));
  const state=read();
  assert.match(init(['--upgrade','--dry-run']),/update AGENTS.md/);
  assert.equal(get('AGENTS.md'),'legacy version');
  init(['--upgrade']);
  assert.equal(get('AGENTS.md'),original);
  assert.deepEqual(read(),state);
});

test('resume after a partial draft and changed discovery inputs',t=>{
  const {init,action,put,edit,audit,read}=workspace(t);
  init(['--stack','astro','--runtime','antigravity']);
  put('docs/specs/brief.md','Book studio');
  action(['draft','brief']);
  action(['approve','brief','2','confirmed scope']);
  edit(s=>{s.discovery.clarifications=[{blocking:true,question:'Payment?'}];});
  action(['confirm','scope'],false);
  edit(s=>{s.discovery.clarifications[0].answer='No';});
  action(['confirm','scope']);
  put('docs/specs/PRD.md','## 1. Introduction\nBook a studio');
  action(['draft','prd']);
  audit(['--mode','draft','--stage','prd']);
  assert.match(audit(['--mode','approval','--stage','prd'],false),/missing_section/);
  action(['checkpoint','2','Next section 2']);
  assert.equal(JSON.parse(action(['status'])).workflow.checkpoint.next,'Next section 2');
  edit(s=>{s.methodology='lean';});
  assert.equal(JSON.parse(action(['status'])).next,'discovery');
  action(['confirm','updated scope']);
  assert.equal(read().documents.prd.status,'outdated');
});
