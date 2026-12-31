import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';

const source = fileURLToPath(new URL('../../../../', import.meta.url));
const resources = fileURLToPath(new URL('../resources/', import.meta.url));
const read = file => fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
const json = file => JSON.parse(read(file));
const presets = json(path.join(resources,'presets.json'));
const digest = data => createHash('sha256').update(data).digest('hex');
const stat = file => fs.lstatSync(file,{throwIfNoEntry:false});
const choices = {
  runtime: ['all','claude','gemini','antigravity','codex'],
  stack: Object.keys(presets),
  methodology: ['hybrid','agile','lean','technical-ddd','spec-driven-ears'],
  'chat-lang': ['id','en','auto'], 'doc-lang': ['id','en','auto'],
  mode: ['greenfield','brownfield','feature','redesign','migration','optimization','audit']
};
function parse(args) {
  const opts = {};
  const aliases = {t:'target',targetpath:'target',r:'runtime',s:'stack',m:'methodology',
    n:'name',chatlang:'chat-lang',doclang:'doc-lang',dryrun:'dry-run',f:'force',h:'help'};
  while (args.length) {
    const token = args.shift();
    const positional = !token.startsWith('-');
    const raw = token.replace(/^--?/,'').toLowerCase();
    const key = positional ? 'target' : Object.hasOwn(aliases,raw) ? aliases[raw] : raw;
    if (Object.hasOwn(opts,key)) throw Error('Duplicate option '+key);
    if (['help','dry-run','upgrade','force'].includes(key)) { opts[key]=true; continue; }
    if (!['target','name',...Object.keys(choices)].includes(key)) throw Error('Unknown option '+key);
    const value = positional ? token : args.shift();
    if (!value?.trim() || value.startsWith('-')) throw Error('Missing value for '+key);
    opts[key] = choices[key] ? value.toLowerCase() : value;
    if (choices[key] && !choices[key].includes(opts[key])) throw Error('Invalid '+key);
  }
  return opts;
}

function main(opts) {
  if (opts.help) return console.log('init-project <target> [--name NAME] [--dry-run] [--upgrade]',choices);
  if (!opts.target) throw Error('A target directory is required.');
  if (opts.force) throw Error('--force retired. Use --dry-run with --upgrade. No data reset.');
  if (Number(process.versions.node.split('.')[0]) < 20) throw Error('Node.js 20+ required.');
  const root = path.resolve(opts.target);
  const at = rel => path.join(root,rel);
  if (stat(root) && (!stat(root).isDirectory() || fs.realpathSync(root)===fs.realpathSync(source))) {
    throw Error('Choose a separate project directory.');
  }
  const stateFile = '.risalyze/state.json';
  const manifest = '.risalyze/installed.json';
  const existing = stat(at(stateFile)) ? json(at(stateFile)) : null;
  const previous = stat(at(manifest)) ? json(at(manifest)) : {};
  const managed = {...previous};
  const runtime = opts.runtime ?? existing?.runtime ?? 'all';
  if (!choices.runtime.includes(runtime)) throw Error('Invalid saved runtime.');
  const plan = [];
  function add(rel,body,owned=true) {
    const current = stat(at(rel));
    if (current) {
      if (!owned) return;
      if (!current.isFile()) throw Error('File conflict '+rel);
      const hash = digest(fs.readFileSync(at(rel)));
      if (hash===digest(body)) { managed[rel]=hash; return; }
      if (!opts.upgrade || previous[rel]!==hash) {
        console.warn('KEEP (review manually)',rel);
        return;
      }
    }
    plan.push({rel,body,op:current?'update':'add'});
    if (owned) managed[rel]=digest(body);
  }
  function copy(from,to=from) {
    const file = path.join(source,from);
    if (stat(file).isDirectory()) {
      for (const entry of fs.readdirSync(file)) copy(from+'/'+entry,to+'/'+entry);
    } else if (stat(file).isFile()) add(to,fs.readFileSync(file));
  }
  for (const file of ['AGENTS.md','.agents/rules','.agents/workflows','.agents/skills.json']) copy(file);
  for (const id of Object.keys(json(path.join(source,'.agents/workflows/catalog.json')))) {
    copy('.agents/skills/risalyze-'+id);
  }
  if (stat(path.join(source,'templates'))) copy('templates','.agents/templates');
  for (const adapter of ['claude','gemini']) {
    if (runtime!=='all' && runtime!==adapter) continue;
    copy(adapter.toUpperCase()+'.md');
    const rel = '.'+adapter+'/skills';
    if (!stat(at(rel))) plan.push({op:'link',rel});
    else if (!stat(at(rel)).isSymbolicLink()) console.warn('KEEP existing runtime directory',rel);
  }
  const brief = 'docs/specs/brief.md';
  if (!existing) {
    if (stat(at(brief))) throw Error('Brief without state. Recover state first.');
    const s = json(path.join(resources,'state.template.json'));
    s.project_name = opts.name ?? path.basename(root);
    s.project_slug = s.project_name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'web-app';
    s.runtime = runtime;
    s.methodology = opts.methodology ?? s.methodology;
    s.workflow.mode = opts.mode ?? s.workflow.mode;
    s.chat_language = opts['chat-lang'] ?? s.chat_language;
    s.doc_language = opts['doc-lang'] ?? s.doc_language;
    s.stack_profile = presets[opts.stack ?? 'undecided'];
    s.documents.brief.updated_at = new Date().toISOString();
    const fields = {...s.stack_profile,stack_preset:s.stack_profile.preset,project_name:s.project_name,methodology:s.methodology};
    add(stateFile,JSON.stringify(s,null,2)+'\n',false);
    add(brief,read(path.join(resources,'brief.template.md')).replace(/{{([A-Z_]+)}}/g,
      (_,key)=>fields[key.toLowerCase()]),false);
  } else {
    if (!stat(at(existing.documents?.brief?.path ?? brief))) throw Error('Restore saved brief before upgrading.');
    console.log('Preserving project state, brief and configuration.');
  }
  for (const dir of ['_ref_ui','docs/specs/attachments','docs/specs/exports']) add(dir+'/.gitkeep','',false);
  const ignore = stat(at('.gitignore')) ? read(at('.gitignore')) : '';
  const missing = ['_ref_ui/','docs/context_history/*.jsonl','.risalyze/cache/','*.tmp']
    .filter(rule=>!ignore.split(/\r?\n/).includes(rule));
  if (missing.length) plan.push({rel:'.gitignore',op:'append',body:(ignore && !ignore.endsWith('\n')?'\n':'')+missing.join('\n')+'\n'});
  if (JSON.stringify(managed)!==JSON.stringify(previous)) {
    plan.push({rel:manifest,op:stat(at(manifest))?'update':'add',body:JSON.stringify(managed,null,2)+'\n'});
  }
  for (const {rel,op} of plan) {
    let parent = root;
    for (const part of rel.split('/').slice(0,-1)) {
      parent = path.join(parent,part);
      if (stat(parent) && !stat(parent).isDirectory()) throw Error('Directory conflict '+parent);
    }
    if (stat(at(rel))?.isSymbolicLink()) throw Error('Link conflict '+rel);
    if (opts['dry-run']) console.log(op,rel);
  }
  if (opts['dry-run']) return;
  for (const {rel,body,op} of plan) {
    const dest = at(rel);
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    if (op==='link') {
      const win = process.platform==='win32';
      try { fs.symlinkSync(win?at('.agents/skills'):'../.agents/skills',dest,win?'junction':'dir'); }
      catch (e) { console.warn('Adapter link unavailable. Use .agents/skills directly.',e.message); }
    } else if (op==='append') fs.appendFileSync(dest,body);
    else fs.writeFileSync(dest,body,{flag:op==='add'?'wx':'w'});
  }
  console.log('Risalyze project',root,'operations:',plan.length);
}
try { main(parse(process.argv.slice(2))); }
catch (error) { console.error(error.message); process.exitCode=1; }
