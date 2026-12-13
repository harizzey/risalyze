#!/usr/bin/env node
/**
 * Risalyze Specification & Repository Auditor (Zero External Dependencies)
 *
 * Modes:
 *   --self-test           Validate the Risalyze repository itself (.agents/, rules, skills, templates)
 *   --project <dir>       Audit a target web app project containing .risalyze/state.json & docs/specs/
 *   --strict              Treat warnings as non-zero exit failures
 */

import fs from "node:fs";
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
  const opts = { selfTest: false, project: ".", strict: false, allowSelfDomain: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--self-test") opts.selfTest = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "--allow-self-domain") opts.allowSelfDomain = true;
    else if (a === "--project" && argv[i + 1]) opts.project = argv[++i];
  }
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
    if (metricHintRegex.test(line)) continue;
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

function checkEarsOnFR(srsContent, methodology, findings) {
  if (methodology !== "spec-driven-ears" && methodology !== "hybrid") return;
  const lines = srsContent.split(/\r?\n/);
  const frRegex = /\bFR-\d+\b/;
  const shallRegex = /\b(shall|must|harus|wajib)\b/i;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (frRegex.test(line) && !line.trim().startsWith("|") && !shallRegex.test(line)) {
      findings.push({
        severity: "warning",
        code: "ears_missing_modal",
        message: `SRS.md:${i + 1} references an FR-xxx statement without EARS modal ("SHALL" / "HARUS").`,
      });
    }
  }
}

function checkZeroLeakage(content, docLabel, allowSelfDomain, findings) {
  if (allowSelfDomain) return;
  const leaked = ["MQ-Studio", "Specra", "Risalyze"];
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
  const expectedSkills = [
    "risalyze-onboarding",
    "risalyze-discovery",
    "risalyze-prd-generator",
    "risalyze-srs-architect",
    "risalyze-ui-stitch-pipeline",
    "risalyze-spec-auditor",
  ];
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
      if (!/^name:\s*\S+/m.test(fmMatch[1]) || !/^description:\s*/m.test(fmMatch[1])) {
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

function runProjectAudit(projectRoot, opts) {
  const findings = [];
  const stateFile = path.join(projectRoot, ".risalyze", "state.json");
  if (!fs.existsSync(stateFile)) {
    findings.push({
      severity: "error",
      code: "missing_state",
      message: `Missing ${path.relative(projectRoot, stateFile) || ".risalyze/state.json"}. Run risalyze-onboarding first.`,
    });
    return findings;
  }

  let state;
  try {
    state = JSON.parse(fs.readFileSync(stateFile, "utf8").replace(/^\uFEFF/, ""));
  } catch (err) {
    findings.push({ severity: "error", code: "invalid_state_json", message: `Invalid .risalyze/state.json: ${err.message}` });
    return findings;
  }

  if (!state.stack_profile || !state.stack_profile.preset) {
    findings.push({ severity: "error", code: "missing_stack_profile", message: ".risalyze/state.json is missing stack_profile.preset." });
  }
  const lh = state.lighthouse_target;
  if (!lh || lh.performance !== 100 || lh.accessibility !== 100 || lh.best_practices !== 100 || lh.seo !== 100) {
    findings.push({ severity: "error", code: "lighthouse_target_invalid", message: "lighthouse_target must enforce 100 across all 4 categories." });
  }

  const readIfPresent = (relPath) => {
    if (!relPath) return null;
    const full = path.join(projectRoot, relPath);
    return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
  };

  const docs = state.documents || {};
  const prdText = readIfPresent(docs.prd?.path || "docs/specs/PRD.md");
  const srsText = readIfPresent(docs.srs?.path || "docs/specs/SRS.md");
  const archText = readIfPresent(docs.architecture?.path || "docs/specs/architecture.md");
  const designText = readIfPresent(docs.design?.path || "docs/specs/design.md");

  if (prdText) {
    if (state.stack_profile?.preset === "undecided") {
      findings.push({
        severity: "warning",
        code: "undecided_stack_for_prd",
        message: "PRD.md exists while stack_profile.preset is still 'undecided'. Confirm recommended framework in .risalyze/state.json.",
      });
    }
    checkNumberedSections(prdText, PRD_SECTIONS, "PRD.md", findings);
    detectAmbiguityInLines(prdText, "PRD.md", findings);
    checkZeroLeakage(prdText, "PRD.md", opts.allowSelfDomain, findings);
  }
  if (srsText) {
    if (state.stack_profile?.preset === "undecided") {
      findings.push({
        severity: "error",
        code: "undecided_stack_for_srs",
        message: "SRS.md cannot be finalized while stack_profile.preset is 'undecided'. Lock stack_profile first.",
      });
    }
    if (docs.prd?.status !== "approved") {
      findings.push({ severity: "error", code: "gating_violation", message: "SRS.md exists while PRD status is not 'approved'." });
    }
    checkNumberedSections(srsText, SRS_SECTIONS, "SRS.md", findings);
    detectAmbiguityInLines(srsText, "SRS.md", findings);
    checkEarsOnFR(srsText, state.methodology || "hybrid", findings);
    checkZeroLeakage(srsText, "SRS.md", opts.allowSelfDomain, findings);

    // Traceability check for REQ-xxx in state.json or PRD.md
    const reqKeys = new Set((state.discovery?.requirements || []).map((r) => r.key).filter(Boolean));
    if (prdText) {
      for (const m of prdText.matchAll(/\bREQ-\d+\b/g)) reqKeys.add(m[0]);
    }
    for (const key of reqKeys) {
      if (!srsText.includes(key)) {
        findings.push({
          severity: "warning",
          code: "orphan_requirement",
          message: `Orphan Requirement: ${key} is not referenced in SRS.md.`,
        });
      }
    }
  }
  if (archText) {
    checkNumberedSections(archText, ARCH_SECTIONS, "architecture.md", findings);
    checkZeroLeakage(archText, "architecture.md", opts.allowSelfDomain, findings);
  }
  if (designText) {
    checkNumberedSections(designText, DESIGN_SECTIONS, "design.md", findings);
    checkZeroLeakage(designText, "design.md", opts.allowSelfDomain, findings);
    checkLighthouseSignals(designText, "design.md", findings);
  }

  // Outdated propagation check
  if (docs.prd?.updated_at && docs.srs?.updated_at && new Date(docs.prd.updated_at) > new Date(docs.srs.updated_at)) {
    findings.push({
      severity: "error",
      code: "outdated_srs",
      message: "PRD was updated after SRS; mark SRS as 'outdated' and resynchronize.",
    });
  }

  return findings;
}

const opts = parseArgs(process.argv.slice(2));
const findings = opts.selfTest
  ? runSelfTest(path.resolve(opts.project))
  : runProjectAudit(path.resolve(opts.project), opts);

const errors = findings.filter((f) => f.severity === "error");
const warnings = findings.filter((f) => f.severity === "warning");

console.log(`Risalyze Audit (${opts.selfTest ? "self-test" : `project: ${path.resolve(opts.project)}`})`);
console.log(`Summary: ${errors.length} error(s), ${warnings.length} warning(s)`);
for (const f of findings) {
  console.log(`  [${f.severity.toUpperCase()}] (${f.code}) ${f.message}`);
}

if (errors.length > 0 || (opts.strict && warnings.length > 0)) {
  process.exit(1);
}
