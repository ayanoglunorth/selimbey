---
name: selimbey
description: Use when designing, building, redesigning, restyling, polishing or reviewing any user interface (screens, pages, landing pages, dashboards, forms, components, design systems, responsive or accessibility audits) on web, mobile or desktop, or when the user says "make it look better", "looks generic", "looks AI-made", "redesign" or "fix the layout". Invoke this before any design specialist, because it is the entry point for interface design and loads the design specialists itself. Not for backend-only work.
---

# Selimbey

Selimbey is a design baseline plus a gate. Small fixes stay inside the baseline. Anything that sets or changes how a surface looks must first load the installed specialist that owns that look. A baseline-only result for those jobs is the generic, templated output users complain about.

## Workflow

1. **Inspect first.** Read the brief, then the product: stack, component library, tokens, icon set, existing screens, and any `PRODUCT.md`, `DESIGN.md`, or design-system files. Keep product facts, behavior, copy, and brand rules unless the request is a redesign. Ask only when a missing fact blocks the work (for example, no product name); otherwise state your reading in one line and continue.
2. **Design read** (new or redesigned surfaces only). One line: audience, surface mode, tone, density, motion level. Pick one coherent direction.
3. **Specialist gate.** Decide with the table below, then load the specialist before writing any UI code. In Claude Code load it with the Skill tool; elsewhere read its entry `SKILL.md` in full. A mention or a summary from memory is not a load. Read [companions.md](references/companions.md) only when the table does not settle the choice.
4. **Receipt.** Before the first edit, send one line: `Selimbey: taste ✓ · impeccable – (no audit) · ui-ux-pro-max ✗ (not installed)`. `✓` only after the load returned, `–` with the reason when the gate did not call for it, `✗` when not installed. Send it once per task.
5. **Build or edit** in the project's own stack, following the specialist's own run. Cover every state the component can reach.
6. **Verify once.** Run the checks in [quality.md](references/quality.md#verification), fix all findings together, confirm once, stop. If the specialist ran its own render checks (Taste's gate), follow its tool rules and add only what it did not cover.

## Specialist gate

Check the platform first. `design-taste-frontend` builds public web sites only: never load it for an app screen, dashboard, docs page, or any mobile or desktop app.

| Task | Load first |
| --- | --- |
| New, redesigned or restyled public web page (landing, marketing, pricing, portfolio, company or product site), including an open "make it look good" brief for one | `design-taste-frontend`, otherwise `impeccable` |
| New, redesigned or restyled app UI: web app screen, dashboard, admin, settings, docs, any mobile or desktop app | `impeccable` |
| Review, audit, critique, polish, simplify, accessibility or responsive hardening of an existing UI | `impeccable` |
| A palette, font pairing, style name, chart type or stack-specific UI rule is needed | `ui-ux-pro-max` (search only, not the whole file) |
| Single-component fix, copy, state or accessibility fix, UI bug | none: baseline only, receipt reads `none (small change)` |

If the user names a skill, that skill wins. If the specialist is not installed, say so in the receipt, continue with the baseline, and commit to a direction before coding: name the font pair, the palette roles and one signature detail. Never install during a design task.

## Surface modes

| Mode | Surfaces | Success looks like |
| --- | --- | --- |
| **Persuade** | marketing, campaigns, pricing, landing pages | the offer is understood and the primary action is obvious |
| **Operate** | apps, dashboards, tools, settings, admin | scanning is fast, controls are predictable, tasks finish |
| **Read** | docs, articles, help, changelogs | comprehension, structure, reading rhythm |
| **Experience** | portfolios, galleries, exhibitions | the artifact leads and the interface recedes |

Pick the mode from the requested surface, not the product: a tool's landing page is Persuade, its docs are Read. Expressiveness scales with the mode: Persuade and Experience can be bold; Operate and Read show craft as precision and restraint.

## Reference map

Load at most one of these; `companions.md` and the final verification section do not count. With a specialist loaded, open only `native.md` (mobile and desktop) or `system.md` (tokens, themes). The other rows apply when no specialist is loaded.

| Situation | Reference |
| --- | --- |
| New screen, page, component, or flow | [build.md](references/build.md) |
| Open-ended brief or new visual world with no specialist installed | [visual-direction.md](references/visual-direction.md) |
| Refine the look of an existing interface | [craft.md](references/craft.md) |
| Substantial upgrade of an existing interface | [redesign.md](references/redesign.md) |
| Tokens, themes, shared components, several related surfaces | [system.md](references/system.md) |
| Audit, accessibility, forms, responsive, motion, final checks | [quality.md](references/quality.md) |
| iOS, Android, desktop apps, or cross-platform | [native.md](references/native.md) |
| Named specialist, or a job beyond the baseline | [companions.md](references/companions.md) |
| `setup`, or the user asks to install a design capability | [setup.md](references/setup.md) |

## Baseline (always apply)

- **Stack discipline.** Use the existing framework, components, tokens, and icon family. Do not add a framework or a second styling system for a visual change.
- **Semantics.** Native elements first (`button`, `a`, `label`, `dialog`). Custom widgets need roles, names, states, and keyboard support.
- **Contrast.** Body text 4.5:1, large text and UI boundaries 3:1. Never use color as the only cue.
- **Targets.** At least 24×24 CSS px (WCAG 2.2); aim for 44×44 pt on touch (48 dp on Android) with 8 px between targets.
- **Type.** Body 16 px or larger on web, 14 px minimum for dense UI. Line length 45–75 characters. Body line-height 1.5–1.7, headings 1.1–1.3.
- **Spacing.** One scale on a 4 px base (4, 8, 12, 16, 24, 32, 48, 64, 96). Related items closer than unrelated groups.
- **States.** Default, hover, focus-visible, pressed, disabled, loading, empty, error, success, and destructive confirmation wherever reachable.
- **Responsive.** Design from 320–375 px up. No horizontal overflow, no content hidden under fixed UI, reflow at 200% zoom.
- **Motion.** 100–300 ms, individual properties (never `transition: all`), transform and opacity, honor `prefers-reduced-motion`, never shift layout.
- **Content.** Real copy and real data shapes. No lorem ipsum, invented testimonials, or fabricated metrics.

## Token discipline

The baseline above is the cheap path. Load more only when it changes the result:

1. SKILL.md and the final verification list: small fixes and ordinary components.
2. Plus one Selimbey reference, as the reference map allows.
3. Plus one specialist: whenever the gate table calls for it. Read its entry file and only the sub-reference or command the task needs, not its whole tree.

Never load two direction-setting specialists for the same surface. `design-taste-frontend-v1`, `gpt-taste` and `stitch-design-taste` are older or alternative styles: use them only when the user names them.
