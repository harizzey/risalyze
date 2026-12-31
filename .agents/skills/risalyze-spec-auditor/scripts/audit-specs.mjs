#!/usr/bin/env node
/**
 * Risalyze Specification & Repository Auditor (Zero External Dependencies)
 *
 * Modes:
 *   --self-test           Validate the Risalyze repository itself (.agents/, rules, skills, templates)
 *   --project <dir>       Audit a target web app project containing .risalyze/state.json & docs/specs/
 *   --mode setup|draft|approval|implementation|release  Stage or release checks
 *   --strict              Treat warnings as non-zero exit failures
 */

import fs from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import process from "node:process";

const PRD_SECTIONS = [
  "Executive Summary",
  "Product Vision",
  "Product Objectives",
  "Problem Statement",
  "Target Audience",
  "User Personas",
  "Business Goals and KPIs",
  "Product Scope",
  "Features and Capabilities",
  "User Stories",
  "User Journey",
  "User Flows",
  "Requirement Prioritization",
  "Business Rules",
  "Assumptions",
  "Constraints",
  "Dependencies",
  "Risks",
  "Product Acceptance Criteria",
  "Open Questions",
];

const SRS_SECTIONS = [
  "Introduction",
  "System Overview",
  "System Context",
  "Architecture",
  "Technology Stack",
  "Functional Requirements",
  "Non-Functional Requirements",
  "Data Model",
  "Database Design",
  "API Specifications",
  "Application Workflows",
  "Business Logic",
  "Authentication and Authorization",
  "Security",
  "Privacy",
  "Integration Specifications",
  "Error Handling",
  "Logging and Diagnostics",
  "Testing Strategy",
  "Acceptance Criteria",
  "Traceability Matrix",
  "Constraints and Assumptions",
];

const ARCH_SECTIONS = [
  "Executive Technical Summary",
  "System Goals and Quality Attributes",
  "Architectural Constraints and Decisions (ADRs)",
  "System Context Diagram (C4 Level 1 - Mermaid)",
  "Container Architecture Diagram (C4 Level 2 - Mermaid)",
  "Component Topology and Module Boundaries (C4 Level 3)",
  "Technology Stack and Framework Justifications",
  "Data Architecture, Storage Models and Partitioning",
  "Data Pipeline, Event Streaming and Concurrency",
  "API Interface Contracts (REST, gRPC, and GraphQL Specifications)",
  "Security Architecture and Threat Modeling (STRIDE)",
  "Authentication, Authorization and Identity Management",
  "Scalability, Caching and Rate-Limiting Strategy",
  "High Availability, Fault Tolerance and Disaster Recovery",
  "Observability, Telemetry, Metrics and Structured Logging",
  "Deployment Topology, Infrastructure as Code and CI/CD",
];

const DESIGN_SECTIONS = [
  "Design Philosophy and Visual Language",
  "Brand Identity and Theme Guidelines",
  "Color Palette and Semantic Design Tokens",
  "Typography Hierarchy and Scale",
  "Spacing, Elevation and Grid Layout",
  "Component Architecture and Atomic Elements",
  "Navigation and User Screen Flows",
  "Wireframe Schemas and Layout Hierarchy",
  "Form and Input Interaction Patterns",
  "Responsive Breakpoints and Adaptation",
  "Motion, Transitions and Animations",
  "Iconography and Visual Assets",
  "Accessibility (WCAG 2.2 AA & Lighthouse 100 Compliance)",
  "Feedback, Empty States and Error Handling",
  "Design-to-Code Mapping",
  "Asset Delivery and Export Specifications",
];

const AMBIGUOUS_TERMS = [
  "lightweight", "modern", "etc", "ringan", "responsif", "dll", "dsb", "dan lain-lain",
  "fast",
  "user-friendly",
  "as soon as possible",
  "asap",
  "seamless",
  "robust",
  "flexible",
  "easy to use",
  "optimal",
  "efficient",
  "scalable",
  "intuitive",
  "cepat",
  "mudah digunakan",
  "ramah pengguna",
  "mulus",
  "fleksibel",
  "efisien",
  "skalabel",
  "intuitif",
  "secepatnya",
];

function parseArgs(argv) {
  const opts = { project: ".", mode: "project" };
  while (argv.length) {
    const arg = argv.shift();
    if (arg === "--self-test") opts.selfTest = true;
    else if (arg === "--strict") opts.strict = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--allow-self-domain") opts.allowSelfDomain = true;
    else if (["--project","--mode","--stage","--revision"].includes(arg) && argv[0] && !argv[0].startsWith("--")) {
      opts[arg.slice(2)] = argv.shift();
    } else throw Error("Unknown or incomplete option " + arg);
  }
  if (!["setup","draft","approval","implementation","release","project"].includes(opts.mode)) throw Error("Invalid audit mode");
  if (["draft","approval"].includes(opts.mode) ? !order.includes(opts.stage) : opts.stage !== undefined) {
    throw Error("Use --stage brief|prd|srs|architecture|design only with --mode draft or approval");
  }
  if (opts.selfTest && opts.mode !== "project") throw Error("Self-test cannot audit project stages");
  if (opts.mode === "release" && !opts.revision) throw Error("Release requires --revision BUILD_ID");
  return opts;
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function checkNumberedSections(content, expectedSections, docLabel, findings) {
  if (!content.trim()) {
    findings.push({ severity: "error", code: "empty_document", message: `${docLabel} is empty.` });
    return;
  }
  for (let idx = 0; idx < expectedSections.length; idx++) {
    const num = idx + 1;
    const title = expectedSections[idx];
    // Match "## 1. Executive Summary" or "## 1. Ringkasan Eksekutif" (flexible on localized title while requiring numbered H2)
    const exactRegex = new RegExp(`^##\\s+${num}\\.\\s+${escapeRegex(title)}`, "im");
    const numOnlyRegex = new RegExp(`^##\\s+${num}\\.\\s+\\S+`, "m");
    if (!exactRegex.test(content) && !numOnlyRegex.test(content)) {
      findings.push({
        severity: "warning",
        code: "missing_section",
        message: `${docLabel} is missing Section ${num} (expected "## ${num}. ${title}").`,
      });
    }
  }
}

function detectAmbiguityInLines(content, docLabel, findings) {
  const lines = content.split(/\r?\n/);
  const reqLineRegex = /\b(REQ|FR|NFR)-\d+\b/;
  const metricHintRegex = /(\d+\s*(ms|s|px|rem|%|fps|kb|mb)|100|wcag|cls\s*=\s*0|4\.5:1)/i;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!reqLineRegex.test(line)) continue;
    const lower = line.toLowerCase();
    if (metricHintRegex.test(line.replace(/\b(?:REQ|FR|NFR)-\d+\b/g, ""))) continue;
    for (const term of AMBIGUOUS_TERMS) {
      const termRegex = new RegExp(`\\b${escapeRegex(term)}\\b`, "i");
      if (termRegex.test(lower)) {
        findings.push({
          severity: "warning",
          code: "ambiguous_requirement",
          message: `${docLabel}:${i + 1} uses ambiguous term "${term}" without a measurable metric.`,
        });
        break;
      }
    }
  }
}

function checkZeroLeakage(content, docLabel, allowSelfDomain, findings) {
  if (allowSelfDomain) return;
  const leaked = ["MQ-Studio", "Specra", "Risalyze", "Antigravity", "Claude Code", "Gemini CLI"];
  for (const token of leaked) {
    if (new RegExp(`\\b${token}\\b`, "i").test(content)) {
      findings.push({
        severity: "warning",
        code: "domain_leakage",
        message: `${docLabel} mentions internal tooling term "${token}". Keep user specs 100% domain-isolated.`,
      });
    }
  }
}

function checkLighthouseSignals(content, docLabel, findings) {
  const checks = [
    { key: "prefers-reduced-motion", pattern: /prefers-reduced-motion/i },
    { key: "CLS = 0", pattern: /\bcls\b|layout shift/i },
    { key: "GPU composited (transform/opacity)", pattern: /\btransform\b|\bopacity\b|gpu/i },
  ];
  for (const c of checks) {
    if (!c.pattern.test(content)) {
      findings.push({
        severity: "warning",
        code: "lighthouse_gap",
        message: `${docLabel} does not explicitly specify Lighthouse guardrail: ${c.key}.`,
      });
    }
  }
}

function runSelfTest(rootDir) {
  const findings = [];
  const requiredRootFiles = ["AGENTS.md", "CLAUDE.md", "GEMINI.md", "README.md", ".gitignore", "LICENSE"];
  for (const rel of requiredRootFiles) {
    if (!fs.existsSync(path.join(rootDir, rel))) {
      findings.push({ severity: "error", code: "missing_root_file", message: `Missing required file: ${rel}` });
    }
  }

  const rulesDir = path.join(rootDir, ".agents", "rules");
  if (!fs.existsSync(rulesDir)) {
    findings.push({ severity: "error", code: "missing_rules_dir", message: "Missing .agents/rules directory" });
  } else {
    const ruleFiles = fs.readdirSync(rulesDir).filter((f) => f.endsWith(".md"));
    if (ruleFiles.length < 4) {
      findings.push({ severity: "error", code: "insufficient_rules", message: `Expected >= 4 rule files, found ${ruleFiles.length}` });
    }
    for (const rf of ruleFiles) {
      const size = fs.statSync(path.join(rulesDir, rf)).size;
      if (size > 24000) {
        findings.push({ severity: "error", code: "rule_size_exceeded", message: `.agents/rules/${rf} exceeds 24,000 byte limit (${size} bytes)` });
      }
    }
  }

  const skillsDir = path.join(rootDir, ".agents", "skills");
  const catalog = load(path.join(rootDir,".agents/workflows/catalog.json"));
  const expectedSkills = Object.keys(catalog).map(id => "risalyze-"+id);
  const workflow = fs.readFileSync(path.join(rootDir,".agents/workflows/risalyze.md"),"utf8");
  if (expectedSkills.length !== 15 || expectedSkills.some(id => !workflow.includes(id))) {
    findings.push({severity:"error",code:"skill_routing",message:"Expected 15 routed skills"});
  }
  for (const sk of expectedSkills) {
    const skDir = path.join(skillsDir, sk);
    const skFile = path.join(skDir, "SKILL.md");
    if (!fs.existsSync(skFile)) {
      findings.push({ severity: "error", code: "missing_skill", message: `Missing skill: .agents/skills/${sk}/SKILL.md` });
      continue;
    }
    const raw = fs.readFileSync(skFile, "utf8");
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      findings.push({ severity: "error", code: "invalid_frontmatter", message: `${sk}/SKILL.md missing YAML frontmatter` });
    } else {
      if (!fmMatch[1].split(/\r?\n/).includes("name: "+sk) || !/^description:\s*/m.test(fmMatch[1])) {
        findings.push({ severity: "error", code: "incomplete_frontmatter", message: `${sk}/SKILL.md frontmatter requires name and description` });
      }
    }
    // Verify relative links inside SKILL.md resolve on disk
    const linkMatches = [...raw.matchAll(/\]\((\.[^)]+)\)/g)];
    for (const lm of linkMatches) {
      const relTarget = lm[1].split("#")[0];
      const resolved = path.resolve(skDir, relTarget);
      if (!fs.existsSync(resolved)) {
        findings.push({ severity: "error", code: "broken_skill_link", message: `${sk}/SKILL.md links to missing path: ${relTarget}` });
      }
    }
  }

  // Verify interactive /risalyze workflow orchestrator
  const workflowFile = path.join(rootDir, ".agents", "workflows", "risalyze.md");
  if (!fs.existsSync(workflowFile)) {
    findings.push({ severity: "error", code: "missing_workflow", message: "Missing workflow: .agents/workflows/risalyze.md" });
  } else {
    const wfRaw = fs.readFileSync(workflowFile, "utf8");
    const wfFm = wfRaw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!wfFm || !/^description:\s*\S+/m.test(wfFm[1])) {
      findings.push({ severity: "error", code: "invalid_workflow_frontmatter", message: ".agents/workflows/risalyze.md requires YAML description frontmatter" });
    }
  }

  // Verify templates match expected section counts
  const tplChecks = [
    { file: "templates/PRD.template.md", sections: PRD_SECTIONS },
    { file: "templates/SRS.template.md", sections: SRS_SECTIONS },
    { file: "templates/architecture.template.md", sections: ARCH_SECTIONS },
    { file: "templates/design.template.md", sections: DESIGN_SECTIONS },
  ];
  for (const tc of tplChecks) {
    const full = path.join(rootDir, tc.file);
    if (!fs.existsSync(full)) {
      findings.push({ severity: "error", code: "missing_template", message: `Missing template: ${tc.file}` });
    } else {
      checkNumberedSections(fs.readFileSync(full, "utf8"), tc.sections, tc.file, findings);
    }
  }

  // Synthetic sanity test for ambiguity detector
  const syntheticFindings = [];
  detectAmbiguityInLines("- REQ-001: Login should be fast and seamless.", "synthetic", syntheticFindings);
  if (syntheticFindings.length === 0) {
    findings.push({ severity: "error", code: "detector_regression", message: "Ambiguity detector self-test failed." });
  }

  return findings;
}

const order = ["brief","prd","srs","architecture","design"];
const headings = {prd:PRD_SECTIONS,srs:SRS_SECTIONS,architecture:ARCH_SECTIONS,design:DESIGN_SECTIONS};
const load = file => JSON.parse(fs.readFileSync(file,"utf8").replace(/^\uFEFF/,""));
const fingerprint = text => createHash("sha256").update(text.replace(/\r\n/g,"\n")).digest("hex");

function splitSections(text, expected, key, partial, fail) {
  const sections = new Map();
  let current, fence;
  for (const line of text.replace(/<!--[\s\S]*?-->/g,"").split(/\r?\n/)) {
    const marker = line.match(/^ {0,3}(\x60{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1].startsWith(fence)) fence = null;
      continue;
    }
    const heading = !fence && line.match(/^##\s+(\d+)\.\s+(\S.*)$/);
    if (heading) {
      const n = Number(heading[1]);
      if (n < 1 || n > expected.length || sections.has(n) || n <= current) fail("section_order",key+" section "+n);
      current = n;
      sections.set(n,[]);
    } else if (current) sections.get(current).push(fence ? (line.trim() ? "[code]" : "") : line);
  }
  if (fence) fail("unclosed_fence",key);
  if (!partial) {
    if (/\{\{[^}]+\}\}/.test(text)) fail("placeholder",key);
    expected.forEach((title,i)=>{
      const body = sections.get(i+1);
      if (!body) fail("missing_section",key+" "+(i+1)+" "+title);
      else if (!body.join("\n").replace(/<!--[\s\S]*?-->/g,"").trim()) fail("empty_section",key+" "+(i+1));
    });
  }
  return n => (sections.get(n)||[]).join("\n");
}

function trace(prd,srs,requirements,fail) {
  const ids = new Set(prd(9).match(/\bREQ-\d+\b/g)||[]);
  const deferred = new Set(), seen = new Set();
  for (const req of requirements) {
    if (!/^REQ-\d+$/.test(req?.key)) { fail("invalid_requirement",String(req?.key)); continue; }
    if (seen.has(req.key)) fail("duplicate_requirement",req.key);
    seen.add(req.key);
    if (!ids.has(req.key)) fail("missing_requirement",req.key+" absent from PRD 9");
    if (req.priority==="Won't Have" || (req.deferred_reason?.trim() && req.priority!=="Must Have")) deferred.add(req.key);
  }
  if (!ids.size) fail("missing_catalog","Define REQ IDs in PRD 9");
  for (const id of ids) if (!seen.has(id)) fail("unconfirmed_requirement",id+" missing from discovery");
  if (!srs) return;
  const defined = new Set(), linked = new Set(), tests = new Set();
  for (const [n,prefix] of [[6,"FR"],[7,"NFR"]]) {
    for (const line of srs(n).split("\n")) {
      const id = line.match(new RegExp("\\b"+prefix+"-\\d+\\b"))?.[0];
      if (!id) continue;
      if (line.replace(id,"").replace(/[|*\x60\s:-]/g,"")==="") fail("empty_spec",id);
      if (defined.has(id)) fail("duplicate_spec",id);
      defined.add(id);
      if (n===6 && !/\b(?:the system shall|sistem harus)\s+\p{L}/iu.test(line.replace(/[*_\x60]/g,""))) {
        fail("ears_missing_modal",id+" requires THE SYSTEM SHALL or SISTEM HARUS and a response");
      }
    }
  }
  if (![...defined].some(id=>id.startsWith("FR-"))) fail("missing_fr","Define behavior in SRS 6");
  if (![...defined].some(id=>id.startsWith("NFR-"))) fail("missing_nfr","Define quality targets in SRS 7");
  const mapped = new Set();
  for (const line of srs(21).split("\n")) {
    if (!line.includes("|") || !/\b(?:REQ|FR|NFR)-\d+\b/.test(line)) continue;
    const cells = line.trim().replace(/^\||\|$/g,"").split("|").map(v=>v.replace(/[\x60*]/g,"").trim());
    const [req,spec,route,test] = cells;
    if (!ids.has(req) || !defined.has(spec) || !route || !/\bT-\d+\b/.test(test||"")) {
      fail("invalid_rtm_row",line); continue;
    }
    linked.add(req);
    mapped.add(spec);
    if (!deferred.has(req)) for (const id of test.match(/\bT-\d+\b/g)) tests.add(id);
  }
  for (const id of ids) if (!deferred.has(id) && !linked.has(id)) fail("orphan_requirement",id+" absent from SRS 21");
  for (const id of defined) if (!mapped.has(id)) fail("unmapped_spec",id);
  if (!tests.size) fail("missing_tests","At least one active test ID required");
  return tests;
}

function runProjectAudit(root,opts) {
  const findings = [];
  const fail = (code,message)=>findings.push({severity:"error",code,message});
  const file = path.join(root,".risalyze/state.json");
  if (!fs.existsSync(file)) { fail("missing_state",file); return findings; }
  const state = load(file);
  if (!["1.0.0","1.1.0"].includes(state.schema_version)) fail("schema","Unsupported schema");
  const docs = state.documents || {};
  const stage = opts.mode==="setup" ? "brief" : opts.stage;
  const end = stage ? order.indexOf(stage) : order.length-1;
  const release = opts.mode==="release";
  const requireApproved = release || opts.mode==="implementation";
  const preset = state.stack_profile?.preset;
  if (!preset) fail("missing_stack_profile","Missing preset");
  if (!state.discovery || !Array.isArray(state.discovery.requirements)) fail("invalid_discovery","Missing discovery requirements array");
  if (["performance","accessibility","best_practices","seo"].some(k=>state.lighthouse_target?.[k]!==100)) {
    fail("lighthouse_target_invalid","All four targets must equal 100");
  }
  if (stage!=="brief" && state.discovery?.status==="confirmed") {
    const signature = fingerprint(JSON.stringify([state.stack_profile,state.methodology,state.discovery.requirements,state.discovery.clarifications,state.discovery.assumptions]));
    if (signature!==state.discovery.baseline) fail("discovery_changed","Reconfirm discovery after reviewing changes");
  }
  const sections = {};
  for (const [i,key] of order.slice(0,end+1).entries()) {
    const doc = docs[key];
    if (!doc?.path || !["draft","pending","approved","locked","outdated"].includes(doc.status)) {
      fail("invalid_document",key); continue;
    }
    const full = path.resolve(root,doc.path);
    const exists = fs.existsSync(full);
    if (!exists && !requireApproved && !stage && i>0 && ["pending","locked"].includes(doc.status)) continue;
    const text = exists ? fs.readFileSync(full,"utf8") : "";
    if (!text.trim()) fail("missing_document",key+" is missing or empty");
    if (opts.mode==="approval" && key===stage && (doc.status!=="draft" || doc.draft_digest!==fingerprint(text))) {
      fail("unrecorded_draft","Record the current draft before approval");
    }
    if (doc.status==="outdated" && opts.mode!=="setup") fail("outdated_"+key,key+" needs review");
    if (doc.status==="approved" && state.schema_version==="1.1.0" &&
        (!doc.approved_at || !state.history?.some(h=>h.id===key && h.version===doc.version && h.digest===doc.digest && h.decision))) {
      fail("missing_decision",key+" lacks versioned approval evidence");
    }
    if (doc.status==="approved" && (doc.digest || state.schema_version==="1.1.0") && doc.digest!==fingerprint(text)) {
      fail("stale_approval",key+" changed or lacks an approval digest");
    }
    if ((requireApproved || (stage && i<end)) && doc.status!=="approved") fail("gating_violation",key+" requires approval");
    if (i===0) {
      if (opts.mode==="approval" && /Describe the core problem|List primary user personas|List must-have capabilities/.test(text)) fail("empty_brief","Complete the brief first");
      continue;
    }
    if (preset==="undecided" || (state.schema_version==="1.1.0" && state.discovery?.status!=="confirmed")) {
      fail("discovery_pending","Confirm discovery and stack before "+key);
    }
    for (const parent of order.slice(0,i)) {
      const p = docs[parent];
      if (p?.status!=="approved") fail("gating_violation",key+" requires approval of "+parent);
      if (Date.parse(p?.updated_at)>Date.parse(doc.updated_at) || (doc.based_on && doc.based_on[parent]!==p?.version)) {
        fail("outdated_"+key,key+" depends on a newer "+parent);
      }
    }
    const partial = opts.mode==="draft" && stage===key;
    sections[key] = splitSections(text,headings[key],key,partial,fail);
    checkZeroLeakage(text,key,opts.allowSelfDomain,findings);
    if (["prd","srs"].includes(key)) detectAmbiguityInLines(text,key,findings);
    if (key==="design" && !partial) checkLighthouseSignals(text,key,findings);
  }
  let tests = new Set();
  if (sections.prd && !(opts.mode==="draft" && stage==="prd")) {
    tests = trace(sections.prd,opts.mode==="draft" && stage==="srs" ? null : sections.srs,
      state.discovery?.requirements || [],fail) || tests;
  }
  if (requireApproved && state.schema_version!=="1.1.0") fail("legacy_state","Migrate and review approvals first");
  if (release) {
    const proof = state.evidence;
    if (!proof || proof.revision!==opts.revision || proof.design_version!==docs.design?.version) {
      fail("stale_evidence","Supply evidence for this build and design version");
    }
    for (const id of ["build","accessibility","lighthouse",...tests]) {
      const result = proof?.checks?.[id];
      const report = typeof result?.path==="string" && result.path ? fs.statSync(path.resolve(root,result.path),{throwIfNoEntry:false}) : null;
      if (result?.status!=="pass" || !report?.isFile() || !report.size) {
        fail("missing_evidence",id+" needs a passing result and report file");
      }
    }
  }
  return findings;
}

try {
  const opts = parseArgs(process.argv.slice(2));
  const root = path.resolve(opts.project);
  const findings = opts.selfTest ? runSelfTest(root) : runProjectAudit(root,opts);
  const errors = findings.filter(f=>f.severity==="error").length;
  const warnings = findings.length-errors;
  const mode = opts.selfTest ? "self-test" : opts.mode;
  if (opts.json) console.log(JSON.stringify({mode,errors,warnings,findings}));
  else {
    console.log("Risalyze Audit ("+mode+")");
    console.log("Summary: "+errors+" error(s), "+warnings+" warning(s)");
    for (const f of findings) console.log("  ["+f.severity.toUpperCase()+"] ("+f.code+") "+f.message);
  }
  if (errors || ((opts.strict || ["approval","implementation","release"].includes(mode)) && warnings)) process.exitCode=1;
} catch (err) {
  console.error("Audit failed:",err.message);
  process.exitCode=2;
}