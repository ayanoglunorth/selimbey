<div align="center">
  <img src="assets/logo.svg" alt="Selimbey logo" width="96" height="96">

  # Selimbey

  **A portable UI/UX design skill that adapts to the agent you already use.**

  [Install](#installation) · [Usage](#usage) · [How it works](#how-it-works) · [Companions](#optional-design-companions)
</div>

Selimbey is a UI/UX skill for coding agents. It covers web, mobile and desktop work, from a single form to a full redesign, and it looks at the existing interface, components, brand and codebase before it changes anything.

The main skill is self-contained. It opens supporting references only when a task calls for them, and the design companions below are optional.

## How it behaves

- It treats a pricing page, a dashboard and an article differently, because it matches the work to its surface first.
- It builds on the project's own components, tokens, icons and styling.
- It checks the states and viewports the changed interface actually reaches.
- For new, redesigned or restyled interfaces it first loads the installed specialist that owns the look (Taste Skill for public web pages, Impeccable for app and native UI), then prints a one-line receipt of what it loaded. Small fixes stay on its own baseline.

## Installation

Run the interactive installer with Node.js 22.20 or later:

```bash
npx -y github:ayanoglunorth/selimbey
```

Choose one or more agents: Codex, Claude Code, Cursor, Gemini CLI, Antigravity IDE, or Antigravity CLI (`agy`). Gemini CLI and Antigravity are separate targets. Then choose the design companions you want; none are selected by default. The installer uses user scope, skips skill folders it finds, and reports each result. Restart the agent or open a new chat afterward.

For scripts, CI, or an agent's own shell (no terminal prompts), pass ids directly:

```bash
npx -y github:ayanoglunorth/selimbey --agent claude-code,codex --companion impeccable,ui-ux-pro-max
npx -y github:ayanoglunorth/selimbey --agent codex --all-companions --dry-run
```

`--list` prints valid agent and companion ids, `--doctor` reports what is installed or `outdated`, and `--update` reinstalls Selimbey over an old copy. After each install the installer checks that the skill folder exists and reports `unverified` instead of `installed` when it cannot find it. Use `--dry-run` to preview commands without installing and `--help` for usage. On npm 12 or newer, add `--allow-git=root` after `npx` if npm blocks a GitHub package with `EALLOWGIT`.

For a standard skill-only installation without companion selection:

```bash
npx skills@latest add ayanoglunorth/selimbey --skill selimbey -a codex -g
```

Change `codex` to another agent supported by the [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md). Selimbey itself has no runtime dependencies. Its installer needs Node.js and network access.

### Update or install manually

For an existing Skills CLI installation:

```bash
npx skills@latest update selimbey -g
```

The installer skips existing skill folders unless you pass `--update`. For a manual Codex install, clone this repository into `~/.agents/skills/selimbey` and restart Codex. Other agents use their own skill directories.

## Usage

Invoke Selimbey directly:

```text
$selimbey Redesign this analytics dashboard for faster daily use.
```

Other examples:

```text
$selimbey Review this form for keyboard access and mobile layout issues.
$selimbey Build a pricing page using this project's current components.
```

Codex may also select Selimbey automatically for ordinary UI and UX requests. For an optional check of available design companions after installation, start a new chat and use:

```text
$selimbey setup      (Codex)
/selimbey setup      (Claude Code)
```

This chat command checks the capabilities the current host exposes, suggests verified options for any gaps, and asks before installing. It runs separately from the terminal installer.

## Optional design companions

The terminal installer offers three independent choices:

| Companion | What it adds | Source |
| --- | --- | --- |
| Impeccable | Detailed interface critique and polish, with agent-specific integrations | [Official site](https://impeccable.style/docs/) |
| Taste Skill (`design-taste-frontend`) | Stronger visual direction for frontend work | [Repository](https://github.com/Leonxlnx/taste-skill) |
| UI UX Pro Max | Searchable styles, palettes, typography, UX guidance, and stack-specific references | [Repository](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |

Choose any combination or skip them all. The installer uses the project's documented terminal method where one exists for the selected agent, and reports unsupported pairs with a link to manual instructions. Impeccable's global install provides the skill; its edit hooks are project-specific on some agents. UI UX Pro Max needs Python 3 when its search script runs.

A gate table in `SKILL.md` decides which specialist a task needs. Selimbey loads it (Skill tool in Claude Code, full `SKILL.md` read elsewhere), follows its workflow, and starts with a receipt such as `Selimbey: taste ✓ · impeccable – (no audit) · ui-ux-pro-max ✗ (not installed)`. If a required specialist is missing it says so, commits to a direction, and continues. It does not install companions as part of a design task.

## How it works

1. Read the brief and inspect the product if one exists.
2. Match the work to its surface: **Persuade** for marketing, **Operate** for tools and dashboards, **Read** for content, or **Experience** for portfolios and galleries.
3. Apply the specialist gate: new or restyled public web pages load Taste; app, dashboard and native UI, audits and polish load Impeccable; lookups use UI UX Pro Max. Small fixes stay inside the baseline in `SKILL.md`.
4. Print the one-line receipt, then build in the project's stack, following the specialist's own run and, if needed, one Selimbey reference.
5. Verify once: widths, themes, keyboard, states, reduced motion, console.

[SKILL.md](SKILL.md) contains the entrypoint and routing table. Guidance in `references/` is loaded only when its situation applies. `agents/openai.yaml` defines display metadata and automatic invocation policy.

## Limitations

- Selimbey provides UI/UX guidance; a task may still require a separate image, motion, brand, browser, or presentation capability.
- Companion installation depends on the selected agent's supported native installer. Unsupported pairs are reported, not silently replaced by a reduced integration.
- Existing product behavior, brand rules, user permissions, and host policy still govern the work.

## Project structure

```text
selimbey/
├── SKILL.md
├── agents/openai.yaml
├── assets/logo.svg
├── references/
│   ├── build.md
│   ├── companions.md
│   ├── native.md
│   ├── craft.md
│   ├── quality.md
│   ├── redesign.md
│   ├── setup.md
│   ├── system.md
│   └── visual-direction.md
├── install.mjs
├── install.test.mjs
├── package.json
├── LICENSE
└── README.md
```

## Validation

Run `npm test` to check installer choices and failure handling. The skill can also be checked with Codex Skill Creator's `quick_validate.py`. These checks do not install third-party companions; use `--dry-run` to inspect the terminal flow.

## Contributing

Focused issues and pull requests are welcome. Keep the core skill portable, and add specialist guidance only when it improves a concrete UI task.

## License

Released under the [MIT License](LICENSE).
</Content>
