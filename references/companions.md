# Companion routing

The gate table in `SKILL.md` says when a specialist is required. This file says how to load one and what to do around it.

## Rules

1. **Catalog, not filesystem.** Check the skill list the host already provides. Do not scan home directories or guess paths. A skill with a different name that clearly covers the job counts.
2. **Load means load.** In Claude Code, call the Skill tool with the skill name. In hosts without one, read the entry `SKILL.md` in full. Then follow the specialist's own run, in its own order. A mention, or a summary written from memory, is not a load.
3. **Named wins.** If the user names a skill or asks for its method or output, use it, even when the gate table says otherwise. If it is not installed, say so; do not imitate it.
4. **One direction owner per surface.** Taste, Impeccable's new-work flow, and the style skills (below) each set a visual direction. Use one. Selimbey stays the integrator: stack, states, accessibility, verification.
5. **One name per specialist.** Use `design-taste-frontend` for Taste. `design-taste-frontend-v1`, `gpt-taste` and `stitch-design-taste` are older or alternative styles: use them only when the user names them.
6. **Pay once, narrowly.** After the entry file, read only the sub-reference or command the task needs.
7. **Absent means continue, out loud.** If the gate calls for a specialist that is not installed, put `✗ (not installed)` in the receipt, finish with the baseline and a committed direction (font pair, palette roles, one signature detail), and mention the gap once. Never install during a design task; installation belongs to [setup.md](setup.md) and needs approval.
8. **Handoff.** Give the specialist the design read (audience, mode, tone, density), the stack, and the files in scope. After it finishes, apply the Selimbey baseline and the [verification](quality.md#verification) pass to its output.
9. **Receipt.** The one-line receipt from `SKILL.md` must match what actually happened. Never mark `✓` for a skill that was not loaded.

## Router

| Signal in the request | Specialist | How to use it |
| --- | --- | --- |
| Public web page only: landing page, marketing site, portfolio, product page; "generic", "AI-looking", "make it award-level" | `design-taste-frontend` (Taste Skill) | Follow its section "The run": it arms a finish gate with `scripts/gate.mjs` and deals palettes, type and layout with `scripts/start.mjs` and `assets/layout/deal.mjs`, so do not choose by taste. Needs Node 22+ and Chrome, Edge, or Chromium. Run from the project root: it writes `.taste-skill/`. Not for app screens, dashboards or native apps: its rules are for company web sites. |
| App screens, dashboards, admin, settings, docs, mobile and desktop UI; critique, audit, polish, simplify, harden, onboard, typeset, layout, colorize, bolder, quieter, animate, adapt, optimize, extract tokens, document the design system, native iOS/Android UI | `impeccable` | Pick the matching command from its Commands table and load only that reference. Its setup step runs its `context` script once per session; follow it. It owns `PRODUCT.md` and `DESIGN.md`. |
| Need a lookup, not a method: palette, font pairing, style names, chart type, UX rule, stack-specific guidance (React, Next, Vue, SwiftUI, Flutter, Compose, shadcn, etc.) | `ui-ux-pro-max` | Run its search script with the right domain or `--stack` and read the answer. Needs Python 3 (`python` on Windows). Do not read its large SKILL.md end to end; read the Search Reference and Query Contract sections. |
| Fine micro-detail: shadows, borders, radii, optical alignment, icon states, enter/exit polish | `make-interfaces-feel-better` | Quick or full review mode. |
| Choreographed or scroll-driven motion beyond CSS transitions | `gsap-*` skills, `motion-design`, `motion-art-direction`, `kinetic-typography` | Pick the one matching the library or technique. |
| Reproduce a screenshot, or an image-first concept | `image-to-code`, `imagegen-frontend-web`, `imagegen-frontend-mobile` | Use only when the user wants image-led work or close reproduction. |
| A named brand's look | `awesome-design-md` | Apply the named brand's design language. |
| A specific aesthetic (minimal, brutalist, high-end) | `minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design` | One style skill at most; do not stack it with Taste. |
| Existing site that looks cheap or templated, ask is a broad upgrade | `impeccable`, then `design-taste-frontend` if a new look is wanted | Fall back to [redesign.md](redesign.md) when neither is installed. |
| Logo, brand identity, banners, slides, social assets | `brand`, `design`, `brandkit`, `slides`, `banner-design`, `social` | Outside UI work; hand off whole. |

## Choosing between overlapping specialists

- Open brief for a public page: Taste. Existing UI needing review or targeted improvement: Impeccable. Need a fact or option list: UI UX Pro Max.
- Taste then Impeccable in sequence is fine (direction, then audit/polish). Taste and a style skill together is not.
- If only one of them is installed, use it for its nearest job and fill the rest from the Selimbey baseline.

## What stays with Selimbey

Accessibility floor, state coverage, responsive checks, the stack-fit rule, and the final verification pass always apply, whichever specialist ran. Specialists do not replace them, and Selimbey does not duplicate their internals.

Routing does not install skills, change permissions, or authorize external actions.
