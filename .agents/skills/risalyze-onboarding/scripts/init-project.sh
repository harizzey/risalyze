#!/usr/bin/env bash
set -euo pipefail

TARGET_PATH=""
RUNTIME="all"
STACK="undecided"
METHODOLOGY="hybrid"
PROJECT_NAME=""
CHAT_LANG="id"
DOC_LANG="en"
FORCE="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --runtime|-r)
      RUNTIME="$(echo "${2:-all}" | tr '[:upper:]' '[:lower:]')"
      shift 2
      ;;
    --stack|-s)
      STACK="$(echo "${2:-undecided}" | tr '[:upper:]' '[:lower:]')"
      shift 2
      ;;
    --methodology|-m)
      METHODOLOGY="$(echo "${2:-hybrid}" | tr '[:upper:]' '[:lower:]')"
      shift 2
      ;;
    --name|-n)
      PROJECT_NAME="${2:-}"
      shift 2
      ;;
    --chat-lang)
      CHAT_LANG="$(echo "${2:-id}" | tr '[:upper:]' '[:lower:]')"
      shift 2
      ;;
    --doc-lang)
      DOC_LANG="$(echo "${2:-en}" | tr '[:upper:]' '[:lower:]')"
      shift 2
      ;;
    --force|-f)
      FORCE="true"
      shift 1
      ;;
    --help|-h)
      echo "Usage: init-project.sh <target-path> [--runtime all|antigravity|claude|gemini] [--stack <preset>] [--methodology hybrid|spec-driven-ears|agile|lean|technical-ddd] [--name <name>] [--force]"
      exit 0
      ;;
    -*)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
    *)
      if [[ -z "$TARGET_PATH" ]]; then
        TARGET_PATH="$1"
      else
        echo "Unexpected positional argument: $1" >&2
        exit 1
      fi
      shift 1
      ;;
  esac
done

if [[ -z "$TARGET_PATH" ]]; then
  echo "Error: target path is required." >&2
  exit 1
fi

case "$RUNTIME" in
  all|antigravity|claude|gemini) ;;
  *) echo "Invalid --runtime '$RUNTIME'. Allowed: all, antigravity, claude, gemini" >&2; exit 1 ;;
esac

case "$METHODOLOGY" in
  hybrid|spec-driven-ears|agile|lean|technical-ddd) ;;
  *) echo "Invalid --methodology '$METHODOLOGY'. Allowed: hybrid, spec-driven-ears, agile, lean, technical-ddd" >&2; exit 1 ;;
esac

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RISALYZE_ROOT="$(cd "$SCRIPT_DIR/../../../.." && pwd)"

mkdir -p "$TARGET_PATH"
RESOLVED_TARGET="$(cd "$TARGET_PATH" && pwd)"

if [[ "$RESOLVED_TARGET" == "$RISALYZE_ROOT" ]]; then
  echo "Error: target path cannot be the Risalyze source repository itself." >&2
  exit 1
fi

if [[ -z "$PROJECT_NAME" ]]; then
  PROJECT_NAME="$(basename "$RESOLVED_TARGET")"
fi
PROJECT_SLUG="$(echo "$PROJECT_NAME" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+|-+$//g')"
[[ -z "$PROJECT_SLUG" ]] && PROJECT_SLUG="web-app"

link_or_copy_dir() {
  local link_path="$1"
  local target_dir="$2"
  mkdir -p "$(dirname "$link_path")"
  if [[ -e "$link_path" || -L "$link_path" ]]; then
    if [[ "$FORCE" != "true" ]]; then
      return 0
    fi
    rm -rf "$link_path"
  fi
  ln -s "$target_dir" "$link_path" 2>/dev/null || cp -R "$target_dir" "$link_path"
}

mkdir -p "$RESOLVED_TARGET/.agents" "$RESOLVED_TARGET/.risalyze" "$RESOLVED_TARGET/docs/specs/attachments" "$RESOLVED_TARGET/docs/specs/exports" "$RESOLVED_TARGET/_ref_ui"

if [[ ! -f "$RESOLVED_TARGET/AGENTS.md" || "$FORCE" == "true" ]]; then
  cp "$RISALYZE_ROOT/AGENTS.md" "$RESOLVED_TARGET/AGENTS.md"
fi

if [[ "$FORCE" == "true" ]]; then
  rm -rf "$RESOLVED_TARGET/.agents"
  mkdir -p "$RESOLVED_TARGET/.agents"
fi
cp -R "$RISALYZE_ROOT/.agents/." "$RESOLVED_TARGET/.agents/"

if [[ "$RUNTIME" == "all" || "$RUNTIME" == "claude" ]]; then
  if [[ ! -f "$RESOLVED_TARGET/CLAUDE.md" || "$FORCE" == "true" ]]; then
    cp "$RISALYZE_ROOT/CLAUDE.md" "$RESOLVED_TARGET/CLAUDE.md"
  fi
  link_or_copy_dir "$RESOLVED_TARGET/.claude/skills" "$RESOLVED_TARGET/.agents/skills"
fi

if [[ "$RUNTIME" == "all" || "$RUNTIME" == "gemini" ]]; then
  if [[ ! -f "$RESOLVED_TARGET/GEMINI.md" || "$FORCE" == "true" ]]; then
    cp "$RISALYZE_ROOT/GEMINI.md" "$RESOLVED_TARGET/GEMINI.md"
  fi
  link_or_copy_dir "$RESOLVED_TARGET/.gemini/skills" "$RESOLVED_TARGET/.agents/skills"
fi

# Resolve stack_profile fields via node (if available) or python3/pure JSON
STATE_FILE="$RESOLVED_TARGET/.risalyze/state.json"
if [[ ! -f "$STATE_FILE" || "$FORCE" == "true" ]]; then
  if command -v node >/dev/null 2>&1; then
    node -e '
      const fs = require("fs");
      const presets = {
        "nextjs-react": { preset: "nextjs-react", frontend: "Next.js (App Router) + React 19 + TypeScript Strict", backend: "Next.js Route Handlers / Server Actions", database: "PostgreSQL + Drizzle ORM", auth: "Auth.js / Better Auth", styling: "Tailwind CSS + Semantic CSS Tokens", state_management: "URL searchParams + Server Components + minimal client state", deployment: "Vercel / Docker Node.js", conventions: ["Keep Server Components default; push client boundaries to interactive leaves", "Use next/image and next/font for Lighthouse 100"] },
        "laravel-inertia": { preset: "laravel-inertia", frontend: "Inertia.js (React/Vue) or Blade + Livewire", backend: "Laravel (PHP 8.3+), Controllers, Form Requests, Policies", database: "PostgreSQL / MySQL + Eloquent ORM", auth: "Laravel Breeze / Fortify / Sanctum", styling: "Tailwind CSS via Vite", state_management: "Inertia shared props + useForm + URL query state", deployment: "Laravel Forge / Docker + Nginx/PHP-FPM", conventions: ["Use Form Requests for validation and Policies for RBAC", "Prefer Inertia page props over duplicating an external REST layer"] },
        "fastapi-spa": { preset: "fastapi-spa", frontend: "React (Vite) / Vue / SvelteKit + TypeScript Strict", backend: "FastAPI (Python 3.12+) + Pydantic v2", database: "PostgreSQL + Async SQLAlchemy / SQLModel", auth: "OAuth2 / JWT + HttpOnly cookies", styling: "Tailwind CSS", state_management: "TanStack Query / typed async store + URL state", deployment: "Docker / Uvicorn + Reverse Proxy", conventions: ["Leverage Pydantic v2 schemas as OpenAPI contract source", "Use FastAPI Depends() cleanly for auth, RBAC, and DB sessions"] },
        "django-spa": { preset: "django-spa", frontend: "Django Templates + HTMX or decoupled SPA", backend: "Django 5.x + Django Ninja / DRF", database: "PostgreSQL + Django ORM", auth: "Django Session Auth / Allauth", styling: "Tailwind CSS", state_management: "Server-rendered HTML/session or typed API client", deployment: "Docker + Gunicorn/Uvicorn + Nginx", conventions: ["Reuse Django ORM, built-in CSRF/auth middleware, and migrations"] },
        "go-htmx": { preset: "go-htmx", frontend: "Templ / html/template + HTMX + minimal Alpine.js", backend: "Go 1.24+ (net/http or Chi/Echo)", database: "SQLite (WAL) or PostgreSQL + sqlc", auth: "HttpOnly Session Cookies + CSRF Middleware", styling: "Tailwind CSS CLI", state_management: "Server-driven hypermedia HTML fragments + URL query state", deployment: "Single Go binary + Docker / systemd", conventions: ["Prefer server-rendered HTML partials over JSON+client-hydration"] },
        "sveltekit": { preset: "sveltekit", frontend: "SvelteKit (Svelte 5 Runes) + TypeScript Strict", backend: "SvelteKit Load Functions & Form Actions", database: "PostgreSQL / SQLite + Drizzle ORM", auth: "Lucia / Arctic / hooks.server.ts", styling: "Tailwind CSS", state_management: "SvelteKit load data, $state/$derived runes, use:enhance", deployment: "Node adapter / Vercel / Cloudflare", conventions: ["Prefer server load functions and progressive-enhancement Form Actions"] },
        "nuxt-vue": { preset: "nuxt-vue", frontend: "Nuxt 3/4 + Vue 3 Composition API + TypeScript Strict", backend: "Nuxt Nitro Server Routes", database: "PostgreSQL / SQLite + Drizzle / Prisma", auth: "nuxt-auth-utils / Better Auth", styling: "Tailwind CSS", state_management: "useFetch / useAsyncData + useState + URL query", deployment: "Nitro Node / Edge / Docker", conventions: ["Use Nitro server routes and Nuxt routeRules for hybrid SSR/ISR"] },
        "astro": { preset: "astro", frontend: "Astro + Selective Islands", backend: "Astro Server Endpoints / SSR Adapter", database: "Optional (Astro DB / Drizzle / Headless CMS)", auth: "Session Cookies / Provider Adapter", styling: "Tailwind CSS", state_management: "Zero-JS by default; localized island state only where needed", deployment: "Static CDN / Vercel / Cloudflare / Node", conventions: ["Ship zero client JavaScript by default; hydrate islands strictly on need"] },
        "custom": { preset: "custom", frontend: "TBD", backend: "TBD", database: "TBD", auth: "TBD", styling: "TBD", state_management: "TBD", deployment: "TBD", conventions: ["Follow idiomatic conventions declared for the custom stack"] },
        "undecided": { preset: "undecided", frontend: "TBD (Recommended during Discovery)", backend: "TBD (Recommended during Discovery)", database: "TBD", auth: "TBD", styling: "TBD", state_management: "TBD", deployment: "TBD", conventions: ["Recommend framework during Discovery based on product requirements, traffic scale, SEO/interactivity, and team background before locking stack_profile"] }
      };
      const sp = presets[process.argv[1]] || presets["undecided"];
      const now = new Date().toISOString();
      const state = {
        schema_version: "1.0.0",
        project_name: process.argv[2],
        project_slug: process.argv[3],
        methodology: process.argv[4],
        chat_language: process.argv[5],
        doc_language: process.argv[6],
        interaction_mode: "discovery",
        runtime: process.argv[7],
        stack_profile: sp,
        lighthouse_target: { performance: 100, accessibility: 100, best_practices: 100, seo: 100, rules: { gpu_composited_motion_only: true, cls_zero: true, prefers_reduced_motion: true } },
        documents: {
          brief: { path: "docs/specs/brief.md", status: "draft", version: 1, updated_at: now },
          prd: { path: "docs/specs/PRD.md", status: "pending", version: 0, updated_at: null, approved_at: null },
          srs: { path: "docs/specs/SRS.md", status: "locked", version: 0, updated_at: null, approved_at: null },
          architecture: { path: "docs/specs/architecture.md", status: "locked", version: 0, updated_at: null, approved_at: null },
          motion_breakdown: { path: "docs/specs/motion-breakdown.md", status: "pending", version: 0, updated_at: null },
          design: { path: "docs/specs/design.md", status: "locked", version: 0, updated_at: null, approved_at: null }
        },
        discovery: { requirements: [], clarifications: [], assumptions: [] }
      };
      fs.writeFileSync(process.argv[8], JSON.stringify(state, null, 2) + "\n");
    ' "$STACK" "$PROJECT_NAME" "$PROJECT_SLUG" "$METHODOLOGY" "$CHAT_LANG" "$DOC_LANG" "$RUNTIME" "$STATE_FILE"
  else
    cp "$RISALYZE_ROOT/.agents/skills/risalyze-onboarding/resources/state.template.json" "$STATE_FILE"
  fi
fi

BRIEF_FILE="$RESOLVED_TARGET/docs/specs/brief.md"
if [[ ! -f "$BRIEF_FILE" || "$FORCE" == "true" ]]; then
  cp "$RISALYZE_ROOT/.agents/skills/risalyze-onboarding/resources/brief.template.md" "$BRIEF_FILE"
  sed -i.bak "s/{{PROJECT_NAME}}/$PROJECT_NAME/g; s/{{METHODOLOGY}}/$METHODOLOGY/g; s/{{STACK_PRESET}}/$STACK/g" "$BRIEF_FILE" && rm -f "$BRIEF_FILE.bak"
fi

touch "$RESOLVED_TARGET/_ref_ui/.gitkeep" "$RESOLVED_TARGET/docs/specs/attachments/.gitkeep" "$RESOLVED_TARGET/docs/specs/exports/.gitkeep"

GITIGNORE_FILE="$RESOLVED_TARGET/.gitignore"
touch "$GITIGNORE_FILE"
for pattern in "_ref_ui/" "docs/context_history/*.jsonl" ".risalyze/cache/" "*.tmp"; do
  grep -qxF "$pattern" "$GITIGNORE_FILE" || echo "$pattern" >> "$GITIGNORE_FILE"
done

echo "Risalyze onboarding complete for '$PROJECT_NAME' (runtime=$RUNTIME, stack=$STACK, methodology=$METHODOLOGY)."
