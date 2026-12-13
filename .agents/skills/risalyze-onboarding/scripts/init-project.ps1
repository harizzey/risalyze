<#
.SYNOPSIS
  Initialize a target web app project with Risalyze specifications, .agents SSOT,
  stack_profile state, and multi-agent runtime adapters.

.EXAMPLE
  .\init-project.ps1 -TargetPath "D:\Projects\my-app" --runtime all --stack laravel-inertia --methodology hybrid
#>

$ErrorActionPreference = "Stop"

# Parse both PowerShell (-TargetPath / -Runtime) and POSIX-style (--runtime / --stack) flags
$TargetPath = ""
$Runtime = "all"
$Stack = "undecided"
$Methodology = "hybrid"
$ProjectName = ""
$ChatLang = "id"
$DocLang = "en"
$Force = $false

$i = 0
while ($i -lt $args.Count) {
    $arg = [string]$args[$i]
    switch -Regex ($arg) {
        '^(-TargetPath|--target|-t)$' {
            $i++; if ($i -lt $args.Count) { $TargetPath = [string]$args[$i] }
        }
        '^(-Runtime|--runtime|-r)$' {
            $i++; if ($i -lt $args.Count) { $Runtime = ([string]$args[$i]).ToLowerInvariant() }
        }
        '^(-Stack|--stack|-s)$' {
            $i++; if ($i -lt $args.Count) { $Stack = ([string]$args[$i]).ToLowerInvariant() }
        }
        '^(-Methodology|--methodology|-m)$' {
            $i++; if ($i -lt $args.Count) { $Methodology = ([string]$args[$i]).ToLowerInvariant() }
        }
        '^(-Name|--name|-n)$' {
            $i++; if ($i -lt $args.Count) { $ProjectName = [string]$args[$i] }
        }
        '^(-ChatLang|--chat-lang)$' {
            $i++; if ($i -lt $args.Count) { $ChatLang = ([string]$args[$i]).ToLowerInvariant() }
        }
        '^(-DocLang|--doc-lang)$' {
            $i++; if ($i -lt $args.Count) { $DocLang = ([string]$args[$i]).ToLowerInvariant() }
        }
        '^(-Force|--force|-f)$' {
            $Force = $true
        }
        default {
            if (-not $arg.StartsWith('-') -and [string]::IsNullOrWhiteSpace($TargetPath)) {
                $TargetPath = $arg
            } else {
                throw "Unknown argument: $arg"
            }
        }
    }
    $i++
}

if ([string]::IsNullOrWhiteSpace($TargetPath)) {
    throw "TargetPath is required. Example: .\init-project.ps1 -TargetPath 'D:\Projects\my-app' --runtime all"
}

$validRuntimes = @("all", "antigravity", "claude", "gemini")
if ($validRuntimes -notcontains $Runtime) {
    throw "Invalid --runtime '$Runtime'. Allowed: all, antigravity, claude, gemini"
}

$validMethods = @("hybrid", "spec-driven-ears", "agile", "lean", "technical-ddd")
if ($validMethods -notcontains $Methodology) {
    throw "Invalid --methodology '$Methodology'. Allowed: hybrid, spec-driven-ears, agile, lean, technical-ddd"
}

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RisalyzeRoot = (Resolve-Path (Join-Path $ScriptDir "..\..\..\..")).Path

if (-not (Test-Path $TargetPath)) {
    New-Item -ItemType Directory -Force -Path $TargetPath | Out-Null
}
$ResolvedTarget = (Resolve-Path $TargetPath).Path

if ($ResolvedTarget -eq $RisalyzeRoot) {
    throw "TargetPath cannot be the Risalyze source repository itself ($RisalyzeRoot)."
}

if ([string]::IsNullOrWhiteSpace($ProjectName)) {
    $ProjectName = Split-Path -Leaf $ResolvedTarget
}
$ProjectSlug = ($ProjectName.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
if ([string]::IsNullOrWhiteSpace($ProjectSlug)) { $ProjectSlug = "web-app" }

function Get-StackProfile([string]$presetName) {
    switch ($presetName) {
        "laravel-inertia" {
            return @{
                preset = "laravel-inertia"
                frontend = "Inertia.js (React/Vue) or Blade + Livewire"
                backend = "Laravel (PHP 8.3+), Controllers, Form Requests, Policies"
                database = "PostgreSQL / MySQL + Eloquent ORM"
                auth = "Laravel Breeze / Fortify / Sanctum Session Auth"
                styling = "Tailwind CSS via Vite"
                state_management = "Inertia shared props + useForm + URL query state"
                deployment = "Laravel Forge / Docker + Nginx/PHP-FPM"
                conventions = @(
                    "Use Form Requests for validation and Policies for RBAC",
                    "Prefer Inertia page props over duplicating an external REST SPA layer"
                )
            }
        }
        "fastapi-spa" {
            return @{
                preset = "fastapi-spa"
                frontend = "React (Vite) / Vue / SvelteKit + TypeScript Strict"
                backend = "FastAPI (Python 3.12+) + Pydantic v2"
                database = "PostgreSQL + Async SQLAlchemy / SQLModel"
                auth = "OAuth2 / JWT + HttpOnly cookies"
                styling = "Tailwind CSS"
                state_management = "TanStack Query / typed async store + URL state"
                deployment = "Docker / Uvicorn + Reverse Proxy or SSR Edge"
                conventions = @(
                    "Leverage Pydantic v2 schemas as OpenAPI contract source",
                    "Use FastAPI Depends() cleanly for auth, RBAC, and DB sessions"
                )
            }
        }
        "django-spa" {
            return @{
                preset = "django-spa"
                frontend = "Django Templates + HTMX or decoupled React/Vue SPA"
                backend = "Django 5.x + Django Ninja / DRF"
                database = "PostgreSQL + Django ORM"
                auth = "Django Session Auth / Allauth"
                styling = "Tailwind CSS"
                state_management = "Server-rendered HTML/session or typed API client"
                deployment = "Docker + Gunicorn/Uvicorn + Nginx"
                conventions = @(
                    "Reuse Django ORM, built-in CSRF/auth middleware, and migrations",
                    "Avoid reimplementing permissions outside Django groups/policies"
                )
            }
        }
        "go-htmx" {
            return @{
                preset = "go-htmx"
                frontend = "Templ / html/template + HTMX + minimal Alpine.js"
                backend = "Go 1.24+ (net/http or Chi/Echo)"
                database = "SQLite (WAL) or PostgreSQL + sqlc"
                auth = "HttpOnly Session Cookies + CSRF Middleware"
                styling = "Tailwind CSS CLI"
                state_management = "Server-driven hypermedia HTML fragments + URL query state"
                deployment = "Single Go binary + Docker / systemd"
                conventions = @(
                    "Prefer server-rendered HTML partials over JSON+client-hydration",
                    "Use sqlc / parameterized queries and clean handler-service-repo layers"
                )
            }
        }
        "sveltekit" {
            return @{
                preset = "sveltekit"
                frontend = "SvelteKit (Svelte 5 Runes) + TypeScript Strict"
                backend = "SvelteKit +page.server.ts Load Functions & Form Actions"
                database = "PostgreSQL / SQLite + Drizzle ORM"
                auth = "Lucia / Arctic / hooks.server.ts"
                styling = "Tailwind CSS"
                state_management = "SvelteKit load data, $state/$derived runes, use:enhance"
                deployment = "Node adapter / Vercel / Cloudflare"
                conventions = @(
                    "Prefer server load functions and progressive-enhancement Form Actions",
                    "Keep client JavaScript minimal for Lighthouse 100"
                )
            }
        }
        "nuxt-vue" {
            return @{
                preset = "nuxt-vue"
                frontend = "Nuxt 3/4 + Vue 3 Composition API + TypeScript Strict"
                backend = "Nuxt Nitro Server Routes"
                database = "PostgreSQL / SQLite + Drizzle / Prisma"
                auth = "nuxt-auth-utils / Better Auth"
                styling = "Tailwind CSS"
                state_management = "useFetch / useAsyncData + useState + URL query"
                deployment = "Nitro Node / Edge / Docker"
                conventions = @(
                    "Use Nitro server routes and Nuxt routeRules for hybrid SSR/ISR",
                    "Use Nuxt Image/Fonts for automatic Lighthouse asset optimization"
                )
            }
        }
        "astro" {
            return @{
                preset = "astro"
                frontend = "Astro + Selective Islands (client:visible / client:idle)"
                backend = "Astro Server Endpoints / SSR Adapter"
                database = "Optional (Astro DB / Drizzle / Headless CMS)"
                auth = "Session Cookies / Provider Adapter (if authenticated)"
                styling = "Tailwind CSS"
                state_management = "Zero-JS by default; localized island state only where needed"
                deployment = "Static CDN / Vercel / Cloudflare / Node"
                conventions = @(
                    "Ship zero client JavaScript by default; hydrate islands strictly on need",
                    "Optimize content images and semantic HTML for instant 4x100 Lighthouse"
                )
            }
        }
        "custom" {
            return @{
                preset = "custom"
                frontend = "TBD (Specify in brief.md & state.json)"
                backend = "TBD (Specify in brief.md & state.json)"
                database = "TBD"
                auth = "TBD"
                styling = "TBD"
                state_management = "TBD"
                deployment = "TBD"
                conventions = @(
                    "Follow idiomatic conventions declared for the custom stack"
                )
            }
        }
        "nextjs-react" {
            return @{
                preset = "nextjs-react"
                frontend = "Next.js (App Router) + React 19 + TypeScript Strict"
                backend = "Next.js Route Handlers / Server Actions"
                database = "PostgreSQL + Drizzle ORM"
                auth = "Auth.js / Better Auth (HttpOnly Sessions)"
                styling = "Tailwind CSS + Semantic CSS Tokens"
                state_management = "URL searchParams + Server Components + minimal client state"
                deployment = "Vercel / Docker Node.js"
                conventions = @(
                    "Keep Server Components default; push 'use client' boundaries to interactive leaves",
                    "Use native next/image and next/font for Lighthouse 100 optimization"
                )
            }
        }
        default {
            return @{
                preset = "undecided"
                frontend = "TBD (Recommended during Discovery)"
                backend = "TBD (Recommended during Discovery)"
                database = "TBD"
                auth = "TBD"
                styling = "TBD"
                state_management = "TBD"
                deployment = "TBD"
                conventions = @(
                    "Recommend framework during Discovery based on product requirements, traffic scale, SEO/interactivity, and team background before locking stack_profile"
                )
            }
        }
    }
}

function Link-Or-CopyDir([string]$linkPath, [string]$targetDir) {
    $parentDir = Split-Path -Parent $linkPath
    if (-not (Test-Path $parentDir)) {
        New-Item -ItemType Directory -Force -Path $parentDir | Out-Null
    }
    if (Test-Path $linkPath) {
        if (-not $Force) { return }
        Remove-Item -Path $linkPath -Recurse -Force
    }
    try {
        New-Item -ItemType Junction -Path $linkPath -Target $targetDir | Out-Null
    } catch {
        Copy-Item -Path $targetDir -Destination $linkPath -Recurse -Force
    }
}

Write-Host "Initializing Risalyze in: $ResolvedTarget (runtime=$Runtime, stack=$Stack, methodology=$Methodology)"

# 1. Create standard directories
$dirs = @(
    (Join-Path $ResolvedTarget ".agents"),
    (Join-Path $ResolvedTarget ".risalyze"),
    (Join-Path $ResolvedTarget "docs\specs"),
    (Join-Path $ResolvedTarget "docs\specs\attachments"),
    (Join-Path $ResolvedTarget "docs\specs\exports"),
    (Join-Path $ResolvedTarget "_ref_ui")
)
foreach ($d in $dirs) {
    if (-not (Test-Path $d)) {
        New-Item -ItemType Directory -Force -Path $d | Out-Null
    }
}

# 2. Copy Single Source of Truth (AGENTS.md + .agents/)
$targetAgentsMd = Join-Path $ResolvedTarget "AGENTS.md"
if (-not (Test-Path $targetAgentsMd) -or $Force) {
    Copy-Item -Path (Join-Path $RisalyzeRoot "AGENTS.md") -Destination $targetAgentsMd -Force
}

$sourceAgentsDir = Join-Path $RisalyzeRoot ".agents"
$targetAgentsDir = Join-Path $ResolvedTarget ".agents"
if ($Force -and (Test-Path $targetAgentsDir)) {
    Remove-Item -Path $targetAgentsDir -Recurse -Force
    New-Item -ItemType Directory -Force -Path $targetAgentsDir | Out-Null
}
Copy-Item -Path (Join-Path $sourceAgentsDir "*") -Destination $targetAgentsDir -Recurse -Force

# 3. Runtime Adapters (--runtime all|antigravity|claude|gemini)
if ($Runtime -eq "all" -or $Runtime -eq "claude") {
    $targetClaudeMd = Join-Path $ResolvedTarget "CLAUDE.md"
    if (-not (Test-Path $targetClaudeMd) -or $Force) {
        Copy-Item -Path (Join-Path $RisalyzeRoot "CLAUDE.md") -Destination $targetClaudeMd -Force
    }
    Link-Or-CopyDir (Join-Path $ResolvedTarget ".claude\skills") (Join-Path $ResolvedTarget ".agents\skills")
}

if ($Runtime -eq "all" -or $Runtime -eq "gemini") {
    $targetGeminiMd = Join-Path $ResolvedTarget "GEMINI.md"
    if (-not (Test-Path $targetGeminiMd) -or $Force) {
        Copy-Item -Path (Join-Path $RisalyzeRoot "GEMINI.md") -Destination $targetGeminiMd -Force
    }
    Link-Or-CopyDir (Join-Path $ResolvedTarget ".gemini\skills") (Join-Path $ResolvedTarget ".agents\skills")
}

# 4. Generate .risalyze/state.json with stack_profile
$statePath = Join-Path $ResolvedTarget ".risalyze\state.json"
$stackProfile = Get-StackProfile $Stack
if (-not (Test-Path $statePath) -or $Force) {
    $nowIso = (Get-Date).ToUniversalTime().ToString("o")
    $stateObj = [ordered]@{
        schema_version = "1.0.0"
        project_name = $ProjectName
        project_slug = $ProjectSlug
        methodology = $Methodology
        chat_language = $ChatLang
        doc_language = $DocLang
        interaction_mode = "discovery"
        runtime = $Runtime
        stack_profile = $stackProfile
        lighthouse_target = @{
            performance = 100
            accessibility = 100
            best_practices = 100
            seo = 100
            rules = @{
                gpu_composited_motion_only = $true
                cls_zero = $true
                prefers_reduced_motion = $true
            }
        }
        documents = [ordered]@{
            brief = @{ path = "docs/specs/brief.md"; status = "draft"; version = 1; updated_at = $nowIso }
            prd = @{ path = "docs/specs/PRD.md"; status = "pending"; version = 0; updated_at = $null; approved_at = $null }
            srs = @{ path = "docs/specs/SRS.md"; status = "locked"; version = 0; updated_at = $null; approved_at = $null }
            architecture = @{ path = "docs/specs/architecture.md"; status = "locked"; version = 0; updated_at = $null; approved_at = $null }
            motion_breakdown = @{ path = "docs/specs/motion-breakdown.md"; status = "pending"; version = 0; updated_at = $null }
            design = @{ path = "docs/specs/design.md"; status = "locked"; version = 0; updated_at = $null; approved_at = $null }
        }
        discovery = @{
            requirements = @()
            clarifications = @()
            assumptions = @()
        }
    }
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($statePath, ($stateObj | ConvertTo-Json -Depth 10) + "`n", $utf8NoBom)
}

# 5. Create initial brief.md from template
$briefPath = Join-Path $ResolvedTarget "docs\specs\brief.md"
if (-not (Test-Path $briefPath) -or $Force) {
    $briefTpl = Get-Content -Path (Join-Path $RisalyzeRoot ".agents\skills\risalyze-onboarding\resources\brief.template.md") -Raw
    $briefContent = $briefTpl.Replace("{{PROJECT_NAME}}", $ProjectName).
        Replace("{{METHODOLOGY}}", $Methodology).
        Replace("{{STACK_PRESET}}", $stackProfile.preset).
        Replace("{{FRONTEND}}", $stackProfile.frontend).
        Replace("{{BACKEND}}", $stackProfile.backend).
        Replace("{{DATABASE}}", $stackProfile.database).
        Replace("{{AUTH}}", $stackProfile.auth).
        Replace("{{STYLING}}", $stackProfile.styling).
        Replace("{{DEPLOYMENT}}", $stackProfile.deployment)
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($briefPath, $briefContent, $utf8NoBom)
}

# 6. Ensure .gitkeep and .gitignore hygiene
foreach ($keep in @(
    (Join-Path $ResolvedTarget "_ref_ui\.gitkeep"),
    (Join-Path $ResolvedTarget "docs\specs\attachments\.gitkeep"),
    (Join-Path $ResolvedTarget "docs\specs\exports\.gitkeep")
)) {
    if (-not (Test-Path $keep)) { New-Item -ItemType File -Path $keep -Force | Out-Null }
}

$gitignorePath = Join-Path $ResolvedTarget ".gitignore"
$ignoreEntries = @("_ref_ui/", "docs/context_history/*.jsonl", ".risalyze/cache/", "*.tmp")
if (Test-Path $gitignorePath) {
    $existingIgnore = Get-Content -Path $gitignorePath -Raw
    foreach ($entry in $ignoreEntries) {
        if ($existingIgnore -notmatch [regex]::Escape($entry)) {
            Add-Content -Path $gitignorePath -Value "`n$entry"
        }
    }
} else {
    Set-Content -Path $gitignorePath -Value ($ignoreEntries -join "`n") -Encoding UTF8
}

Write-Host "Risalyze onboarding complete for '$ProjectName'."
