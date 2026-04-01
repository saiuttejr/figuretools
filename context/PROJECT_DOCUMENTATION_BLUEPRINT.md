# Project Documentation Blueprint

> A reusable framework for maintaining living, structured, AI-friendly project documentation. Derived from a battle-tested documentation system used across a full-stack monorepo with web, mobile, API, and database layers.

---

## Table of Contents

1. [Philosophy](#1--philosophy)
2. [Documentation Architecture — The 6-Layer System](#2--documentation-architecture--the-6-layer-system)
3. [Layer 1: The Master Blueprint](#3--layer-1-the-master-blueprint)
4. [Layer 2: Current State Snapshot](#4--layer-2-current-state-snapshot)
5. [Layer 3: Active Decisions Log](#5--layer-3-active-decisions-log)
6. [Layer 4: Discussion Diary / Session Log](#6--layer-4-discussion-diary--session-log)
7. [Layer 5: Public-Facing Documentation](#7--layer-5-public-facing-documentation)
8. [Layer 6: Lifecycle & Quality Documents](#8--layer-6-lifecycle--quality-documents)
9. [Deprecated Documentation](#9--deprecated-documentation)
10. [Folder Structure Template](#10--folder-structure-template)
11. [Update Rules & Governance](#11--update-rules--governance)
12. [Document Relationships & Conflict Resolution](#12--document-relationships--conflict-resolution)
13. [Writing Guidelines](#13--writing-guidelines)
14. [AI & LLM Friendliness](#14--ai--llm-friendliness)
15. [Checklist: Setting Up Docs for a New Project](#15--checklist-setting-up-docs-for-a-new-project)

---

## §1 — Philosophy

### Core Principles

1. **Documentation is code** — Docs live in the repo, versioned with git, reviewed in PRs. External wikis rot.
2. **Single Source of Truth** — One authoritative document per concern. When two docs conflict, there must be a clear winner.
3. **Living documents over snapshots** — Current-state docs are updated in-place. History is preserved in append-only logs.
4. **Structured for humans AND machines** — Tables, consistent headings, and front-matter make docs parseable by AI assistants and searchable by humans.
5. **Mandatory, not optional** — If you changed the code, you update the docs. No exceptions.
6. **Separate current state from history** — What's true *right now* is in one place. How we got here is in another.
7. **Deprecate, don't delete** — Old docs move to a `deprecated/` folder with a clear label. They're still searchable for archaeological context.

### Why This Works

- **Onboarding speed**: A new contributor reads one document (the Master Blueprint) and knows everything.
- **AI-assisted development**: LLMs can read your `context/` folder and have full project context without you explaining it.
- **Decision archaeology**: "Why did we choose X?" is always answerable from the Decisions Log.
- **No drift**: Current-state docs that lag behind are caught by the update rule.

---

## §2 — Documentation Architecture — The 6-Layer System

```
Layer 1: Master Blueprint          → The SINGLE source of truth (everything in one place)
Layer 2: Current State Snapshot    → What's true RIGHT NOW (living, overwritten)
Layer 3: Active Decisions Log      → Current decisions still in effect (living, pruned)
Layer 4: Discussion Diary          → Full history of all sessions/decisions (append-only)
Layer 5: Public-Facing Docs        → README, CONTRIBUTING, store listings (outward-facing)
Layer 6: Lifecycle & Quality       → CHANGELOG, QA reports, migration notes (process docs)
```

Each layer has a distinct purpose, update cadence, and audience. **Never merge two layers into one document.**

### Layer Hierarchy (Conflict Resolution Order)

```
Master Blueprint > Current State > Decisions Log > Discussion Diary > README
```

When documents conflict, the higher layer wins. Always.

---

## §3 — Layer 1: The Master Blueprint

**File**: `context/PROJECT_BLUEPRINT.md`  
**Purpose**: The single, comprehensive source of truth for the entire project.  
**Audience**: Core team, AI assistants, future maintainers.  
**Update cadence**: Every session / every change.  
**Style**: Overwrite to stay current. Add a changelog section at the bottom.

### What It Must Contain

Use `§` section numbering for easy cross-referencing.

| Section | Contents |
|---------|----------|
| **§0 — Document Governance** | Update rules, confidentiality classification, compliance statement, version history |
| **§1 — Project Identity** | Product name, tagline, mission, core thesis, domain, live URLs, repo structure, license, target audience, business model, competitive moat, glossary |
| **§2 — Architecture Overview** | Monorepo structure (diagram), dependency graph, tech stack table, data flow diagram, deployment topology, environment table |
| **§3 — Package/Module Reference** | Per-package: purpose, key exports, file listing with descriptions |
| **§4 — Data Architecture** | Data sources, data flow, schemas, seed data, migration strategy |
| **§5 — External Services & Keys** | API keys, third-party services, rate limits, env vars table |
| **§6 — Core Algorithms & Logic** | Scoring formulas, computation engines, business logic details |
| **§7 — UI/UX & Design System** | Color palette, typography, tokens, component primitives, animations, dark/light mode strategy |
| **§8 — Routes & Screens** | Full route table (web), screen table (mobile), API endpoint table |
| **§9 — Authentication & Security** | Auth flow, RLS policies, CORS config, security headers |
| **§10 — Build & Deployment** | Build commands, CI/CD pipeline, deployment targets, Docker config |
| **§11 — Development Workflow** | Dev setup, scripts, coding conventions, PR process |
| **§12 — Decision Log** | Numbered decisions with rationale (mirrors Layer 3 but inline) |
| **§13 — Risk Register** | Known risks, mitigations, open questions |
| **§14 — Roadmap** | Phase plan, current phase, what's next |
| **§15 — Known Issues** | Bugs, tech debt, things that don't work yet |
| **§16 — Changelog** | Document-level version history (not code changelog) |

### Template

```markdown
# [Project Name] — Project Blueprint & Continuity Document

> **Classification**: [PUBLIC / INTERNAL / RESTRICTED]

---

## §0 — Document Governance

### Mandatory Update Rule
**All contributors MUST update this document** when making any of the following changes:
- Adding, removing, or renaming packages, routes, database tables, or environment variables
- Changing the tech stack, deployment topology, or build pipeline
- Making architectural decisions or reversing previous ones
- Modifying core algorithms, data pipeline, or business logic

### Single Source of Truth Declaration
This document **supersedes all other documentation**. When a conflict exists between
this document and any other file, **this document is authoritative**.

### Version History
| Date | Version | Author | Changes |
|------|---------|--------|---------|
| YYYY-MM-DD | 1.0 | [Name] | Initial creation |

---

## §1 — Project Identity
[Fill in: name, tagline, mission, thesis, domain, URLs, license, audience, revenue, moat, glossary]

## §2 — Architecture Overview
[Fill in: structure diagrams, dependency graph, tech stack, data flow, deployment topology]

[... continue for all sections ...]
```

### Key Rules

- Use **tables** for structured data (routes, env vars, types, decisions).
- Use **Mermaid diagrams** for architecture, data flow, and deployment topology.
- Include a **Glossary** — define every project-specific term.
- Number decisions sequentially and never reuse numbers.

---

## §4 — Layer 2: Current State Snapshot

**File**: `context/current/APP_STATE.md`  
**Purpose**: A quick-reference snapshot of what the project looks like RIGHT NOW.  
**Audience**: Active developers who need fast answers.  
**Update cadence**: Every session.  
**Style**: Overwrite freely. Remove anything no longer true.

### What It Must Contain

| Section | Contents |
|---------|----------|
| **Header** | Last updated date, session number, version number |
| **Overview** | One-paragraph product summary |
| **Architecture** | Current file tree (annotated), package list |
| **Routes / Screens** | Full tables of all routes, endpoints, screens |
| **Data** | Current DB stats (row counts, migration count, data sources) |
| **Build Status** | Package count, error count, deploy status |
| **Key files** | Type definitions table, component inventory |

### Key Rules

- **Only current facts**. If something was removed, remove it from this doc.
- **History lives elsewhere** — point to `context/logs/` for "how we got here."
- Include the **last updated** date and session number in the header.
- This file may lag behind the Master Blueprint — that's acceptable as long as the Blueprint is always authoritative.

---

## §5 — Layer 3: Active Decisions Log

**File**: `context/current/DECISIONS.md`  
**Purpose**: A numbered log of every active architectural, product, and technical decision.  
**Audience**: Anyone asking "why is it done this way?"  
**Update cadence**: When decisions are made or reversed.  
**Style**: Add new decisions. Remove superseded ones (move to diary).

### Format

```markdown
# [Project Name] — Active Decisions & Direction

> **Last updated**: YYYY-MM-DD (Session N)
> **Rule**: Only current decisions still in effect. Remove superseded/resolved items.
>   History lives in `context/logs/`.

---

## Product Direction
- **Identity**: [One-line product definition]
- **Core thesis**: [The founding insight]
- **Audience**: [Who it's for]
- **Moat**: [Why competitors can't easily copy this]

---

## Active Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| 1 | [What was decided] | [Why] |
| 2 | ... | ... |
```

### Key Rules

- **Sequential numbering** — never reuse a number, even after removal.
- **One row = one decision** — not paragraphs, not essays. One clear statement + rationale.
- **Remove superseded decisions** — they go to the Discussion Diary with a `[SUPERSEDED by #N]` note.
- **Include the session number** where the decision was made.
- Decisions should cover: tech stack choices, architectural patterns, UX conventions, data strategies, security policies, deployment decisions, design system rules.

---

## §6 — Layer 4: Discussion Diary / Session Log

**File**: `context/logs/project_discussion_diary.md` (or split into per-session files)  
**Purpose**: The complete, append-only history of how the project evolved.  
**Audience**: Future you, archaeological context, AI context window.  
**Update cadence**: After every working session or significant discussion.  
**Style**: APPEND ONLY — never edit or delete previous entries.

### Format

```markdown
# [Project Name] — Discussion Diary

> Tracks all sessions, decisions, and evolution of the project.
> This file is the living record. Always append — never overwrite history.

---

## Session N — [Topic/Title] (YYYY-MM-DD)

### Context
[What prompted this session? What was the state before?]

### Decisions Made
[What was decided? Include numbered decisions that feed into DECISIONS.md]

### Changes Implemented
[What was actually changed in code/config?]

### Risks / Open Questions
[What's still unresolved?]

### Files Modified
[List of key files touched]

---
```

### Key Rules

- **Always append, never overwrite**. Session 1 should be readable years later.
- Include **session numbers** that match references in other docs.
- A session = a working day, a pairing session, a significant discussion, or a planning block.
- Include **concrete details**: file names, function names, migration numbers — not vague summaries.
- This is the only place where **past decisions and superseded approaches** are preserved.

---

## §7 — Layer 5: Public-Facing Documentation

These documents face outward — to users, contributors, app store reviewers, or the open-source community.

### README.md (Root)

**Purpose**: First impression. What the project does, how to run it, who built it.  
**Audience**: New visitors, potential contributors, hiring managers.

**Must contain**:
- Product name + one-liner
- What it does (feature bullets)
- Project structure (annotated tree)
- Tech stack summary
- Getting started (setup + run commands)
- Author/team credit

**Must NOT contain**: Internal architecture details, env var values, security configurations, internal decisions.

### CONTRIBUTING.md

**Purpose**: How to contribute feedback, report bugs, or submit code.  
**Audience**: External contributors, beta testers, community members.

**Must contain**:
- How to write bug reports (what happened, where, steps, screenshots)
- How to write feature requests (what, why)
- Community guidelines (one topic per issue, be respectful)
- Voting/prioritization mechanism (e.g., 👍 reactions)

### PLAY_STORE_LISTING.md / APP_STORE_LISTING.md (if applicable)

**Purpose**: Draft copy for app store listings, kept in sync with the product.  
**Must contain**: App name, category, descriptions (short + long), screenshot specs, data safety answers.

---

## §8 — Layer 6: Lifecycle & Quality Documents

### CHANGELOG.md

**Purpose**: User-facing record of what changed in each release.  
**Format**: Follow [Keep a Changelog](https://keepachangelog.com/) + [Semantic Versioning](https://semver.org/).

```markdown
## [X.Y.Z] — YYYY-MM-DD

### Added
- [New feature or capability]

### Changed
- [Modification to existing behavior]

### Fixed
- [Bug fix with root cause]

### Removed
- [Removed feature or deprecated item]
```

**Key rules**:
- Every version gets a date.
- Group changes by type: Added / Changed / Fixed / Removed / Security / Deprecated.
- Include the root cause in bug fix descriptions, not just "fixed bug."
- Reference file paths and component names for developer context.

### QA_REPORT.md

**Purpose**: Formal audit of the codebase — bugs, security issues, accessibility violations.  
**Format**:

```markdown
# [Project] — QA Report

**Date**: YYYY-MM-DD
**Version**: X.Y.Z
**Scope**: [What was audited]

## Executive Summary
| Platform | Critical | High | Medium | Low | Total |
|----------|----------|------|--------|-----|-------|
| Web      | N        | N    | N      | N   | N     |

## Findings

### [ID]: [Title]
- **Severity**: Critical / High / Medium / Low
- **Platform**: Web / Mobile / API / Cross-platform
- **File**: `path/to/file.ts` (line N)
- **Description**: [What's wrong]
- **Impact**: [What breaks or is at risk]
- **Recommendation**: [How to fix it]
```

**Key rules**:
- Use severity-based IDs (CRIT-01, HIGH-01, MED-01, LOW-01).
- Include exact file paths and line numbers.
- Separate security findings from functional bugs.
- Include a test coverage statement.

---

## §9 — Deprecated Documentation

**Folder**: `deprecated/`  
**Purpose**: Graveyard for documents that are no longer authoritative but still contain useful historical context.

### Rules

1. **Never delete old docs** — move them to `deprecated/`.
2. **Prefix with `(deprecated)`** in the filename: `(deprecated)plan_v2.md`.
3. **Add a deprecation notice** at the top of the file:
   ```markdown
   > ⚠️ **DEPRECATED** — Superseded by `context/PROJECT_BLUEPRINT.md` as of YYYY-MM-DD.
   > This document is preserved for historical reference only.
   ```
4. Use a `deprecated/temp/` subfolder for scratch files, brainstorm outputs, and one-off explorations.

---

## §10 — Folder Structure Template

```
project-root/
├── README.md                          # Layer 5 — Public-facing overview
├── RESUME.md                          # Optional — project pitch / portfolio summary
│
├── context/                           # 🧠 Project brain — all internal documentation
│   ├── PROJECT_BLUEPRINT.md           # Layer 1 — THE source of truth
│   ├── current/                       # Layer 2+3 — Living, overwritten docs
│   │   ├── APP_STATE.md               # Current state snapshot
│   │   └── DECISIONS.md               # Active decisions
│   └── logs/                          # Layer 4 — Append-only history
│       ├── project_discussion_diary.md  # Session diary
│       └── ProjectContext.md          # Optional — additional context/notes
│
├── deprecated/                        # Old docs, preserved for archaeology
│   ├── (deprecated)old_plan.md
│   └── temp/                          # Scratch files, brainstorms, one-offs
│
├── src-or-app-folder/                 # Your actual code
│   ├── CHANGELOG.md                   # Layer 6 — Release history
│   ├── QA_REPORT.md                   # Layer 6 — Quality audit
│   ├── CONTRIBUTING.md                # Layer 5 — Contribution guide
│   └── PLAY_STORE_LISTING.md          # Layer 5 — Store listing draft
│
└── [feedback-repo]/                   # Optional — separate repo for public feedback
    ├── README.md
    └── CONTRIBUTING.md
```

### Naming Conventions

| Pattern | Use for | Example |
|---------|---------|---------|
| `UPPER_CASE.md` | Top-level docs & standards | `README.md`, `CHANGELOG.md`, `QA_REPORT.md` |
| `PascalCase.md` or `Title_Case.md` | Context documents | `ProjectContext.md`, `PROJECT_BLUEPRINT.md` |
| `(deprecated)name.md` | Deprecated files | `(deprecated)plan_v2.md` |
| `lowercase-with-dashes.md` | Supplementary docs | `project_discussion_diary.md` |

---

## §11 — Update Rules & Governance

### The Golden Rule

> **If you changed the code, you update the docs. No exceptions.**

### What Triggers a Doc Update

| Change Type | Update These Docs |
|-------------|-------------------|
| New route / screen / endpoint | Blueprint §8, APP_STATE routes table |
| New package / dependency | Blueprint §2–3, APP_STATE architecture |
| Database migration | Blueprint §4, APP_STATE data section |
| New env variable | Blueprint §5 |
| Architectural decision | DECISIONS.md, Blueprint §12 |
| Bug fix (shipped) | CHANGELOG.md |
| Feature (shipped) | CHANGELOG.md, APP_STATE, Blueprint |
| Design system change | Blueprint §7 |
| Session / discussion | Discussion Diary (append) |
| Removed or superseded feature | Remove from APP_STATE, add to Diary |

### Review Process

- **PRs should include doc updates** — reviewers should check that relevant Blueprint/State sections are updated.
- **Session start ritual**: Read APP_STATE.md to calibrate. Note the session number.
- **Session end ritual**: Update APP_STATE.md, append to Discussion Diary, bump session number.

### Versioning

- **Blueprint**: Use a `§16 — Changelog` section at the bottom with date + summary.
- **APP_STATE**: Bump the `Last updated` header with session number and version.
- **DECISIONS**: Update the `Last updated` header.
- **Discussion Diary**: Add a new `## Session N` section.
- **CHANGELOG.md**: Add a new version block following Keep a Changelog format.

---

## §12 — Document Relationships & Conflict Resolution

```
                    ┌─────────────────────────┐
                    │   PROJECT_BLUEPRINT.md   │  ← Authoritative source of truth
                    │   (Layer 1)              │
                    └────────┬────────────────┘
                             │ supersedes
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼─────┐ ┌─────▼──────┐ ┌─────▼──────────┐
    │  APP_STATE.md  │ │ DECISIONS  │ │ Discussion     │
    │  (Layer 2)     │ │ (Layer 3)  │ │ Diary (Layer 4)│
    │  Runtime snap  │ │ Active     │ │ Full history   │
    │  May lag       │ │ decisions  │ │ Append-only    │
    └───────────────┘ └────────────┘ └────────────────┘
              │              │              │
              └──────────────┼──────────────┘
                             │ feeds into
              ┌──────────────┼──────────────┐
              │              │              │
    ┌─────────▼─────┐ ┌─────▼──────┐ ┌─────▼─────────┐
    │  README.md     │ │ CHANGELOG  │ │  QA_REPORT    │
    │  (Layer 5)     │ │ (Layer 6)  │ │  (Layer 6)    │
    │  Public-facing │ │ Releases   │ │  Audit trail  │
    └───────────────┘ └────────────┘ └───────────────┘
```

### Rules

1. **Blueprint wins**. Always. If APP_STATE says "5 routes" but Blueprint says "8 routes", the Blueprint is correct and APP_STATE needs updating.
2. **APP_STATE may lag** — it's a convenience doc, not the authority.
3. **Decisions in DECISIONS.md are a subset** of Blueprint §12. DECISIONS.md is for quick reference; Blueprint is comprehensive.
4. **Discussion Diary never lies** — it's append-only and preserves the actual history, even if later decisions reversed it.
5. **README summarizes** — it should never contain information not found in the Blueprint.

---

## §13 — Writing Guidelines

### General

- **Be concrete, not vague**. Write `3,309 foods across 4 data sources` not `many foods from various sources`.
- **Include counts, versions, and dates**. Write `TypeScript 5.8+, 25 routes, 16 migrations` not `TypeScript, many routes`.
- **Use tables** for structured data (routes, env vars, decisions, type definitions).
- **Use Mermaid** for architecture diagrams — they render in GitHub and most markdown viewers.
- **Reference files by path**. Write `apps/web/src/app/log/page.tsx` not `the log page`.
- **One decision per row**. The decision column is a statement, the rationale column explains why.

### Formatting Standards

| Element | Format |
|---------|--------|
| Section headers | `## §N — Title` for Blueprint; `## Title` for other docs |
| Version numbers | `vX.Y.Z` following semver |
| Dates | `YYYY-MM-DD` |
| File paths | Backtick inline code: `` `src/lib/storage.ts` `` |
| Decisions | Numbered table: `| # | Decision | Rationale |` |
| Tech stack | Table: `| Package | Framework | Version | Purpose |` |
| Routes | Table: `| Route | Method/Type | Purpose |` |
| Status markers | ✅ Done, ⚠️ Warning, ❌ Broken, 🚧 In Progress |

### What NOT to Do

- Don't write prose paragraphs when a table would work.
- Don't duplicate information across docs — reference the authoritative source instead.
- Don't leave stale information. If something was removed, remove it from current-state docs.
- Don't put secrets, API keys, or credentials in documentation (even private repos).
- Don't use relative dates ("last week", "recently") — use absolute dates.

---

## §14 — AI & LLM Friendliness

This documentation system is designed to work well with AI coding assistants (GitHub Copilot, Claude, ChatGPT, etc.). Here's why and how:

### Why It Works for AI

1. **`context/` folder = instant project context**. Point an AI at this folder and it knows everything.
2. **Structured tables** are easier for LLMs to parse than prose paragraphs.
3. **Glossary terms** prevent AI from misunderstanding project-specific concepts.
4. **Decision log** lets AI understand *why* things are done a certain way, not just *what*.
5. **File path references** let AI navigate your codebase without guessing.

### AI-Specific Tips

- Keep the Blueprint under ~15,000 words — large enough to be comprehensive, small enough to fit in an LLM context window.
- Use consistent terminology throughout (define in the Glossary, use everywhere).
- When working with AI, start sessions by pointing it to `context/PROJECT_BLUEPRINT.md`.
- The Discussion Diary is your "long-term memory" for AI sessions — append session summaries so future sessions have context.
- Use the AI to *help maintain docs* — after making changes, ask it to update the relevant documentation sections.

---

## §15 — Checklist: Setting Up Docs for a New Project

### Day 1 — Foundation

- [ ] Create the `context/` folder structure:
  ```
  context/
  ├── PROJECT_BLUEPRINT.md
  ├── current/
  │   ├── APP_STATE.md
  │   └── DECISIONS.md
  └── logs/
      └── project_discussion_diary.md
  ```
- [ ] Create `deprecated/` folder (empty for now).
- [ ] Write the Blueprint §0 (Governance) and §1 (Project Identity).
- [ ] Write the initial README.md with product name, one-liner, and getting started.
- [ ] Record Session 1 in the Discussion Diary.
- [ ] Make Decision #1 in DECISIONS.md (usually the tech stack choice).

### Week 1 — Flesh Out

- [ ] Complete Blueprint §2 (Architecture) with at least one diagram.
- [ ] Complete Blueprint §3 (Package/Module Reference).
- [ ] Document all env variables in Blueprint §5.
- [ ] Create the initial APP_STATE.md with current file tree and route list.
- [ ] Set up CHANGELOG.md with the first entry.

### Ongoing — Every Session

- [ ] Start: Read APP_STATE.md to calibrate.
- [ ] During: Update DECISIONS.md when making architectural choices.
- [ ] End: Update APP_STATE.md, append to Discussion Diary.
- [ ] On release: Update CHANGELOG.md.
- [ ] On audit: Create/update QA_REPORT.md.

### Before Launch

- [ ] Full Blueprint review — is everything current?
- [ ] README review — does it accurately represent the shipped product?
- [ ] CONTRIBUTING.md — ready for external contributors?
- [ ] All env vars documented with descriptions and example values.
- [ ] Deprecated docs moved to `deprecated/` with notices.
- [ ] QA_REPORT.md with severity-ranked findings.

---

## Quick Reference Card

| Question | Where to look |
|----------|---------------|
| "What does this project do?" | README.md |
| "How is it built?" | Blueprint §2 |
| "What's the current state?" | APP_STATE.md |
| "Why was X decided?" | DECISIONS.md → Blueprint §12 |
| "What happened in Session 5?" | Discussion Diary |
| "What changed in v2.3?" | CHANGELOG.md |
| "What bugs exist?" | QA_REPORT.md |
| "How do I contribute?" | CONTRIBUTING.md |
| "Where's the old plan?" | deprecated/ |
| "What does [term] mean?" | Blueprint §1 Glossary |

---

*This blueprint itself is a living document. Adapt it to your project's size and needs — a solo side project might only need Layers 1, 4, and 5. A team project needs all six.*
