---
title: "Claude Code and Cursor: UI that looks designed, not generated"
description: Why AI coding agents write interfaces that all look the same, and the two things that fix it, real components in your project and a rules file the agent reads.
published: 2026-12-24
order: 2
---

Ask an AI coding agent for a settings page and you get one quickly. Ask for five and you can tell they were generated: each with its own idea of a button, gray borders on gray, a gradient here, a shadow there, every corner a different radius. Nothing is wrong with any one of them. They just don't belong together.

This is not the model being bad at design. It is the model guessing, page after page, because nothing in the project tells it what your interface is made of.

## Why it happens

An agent writes what the code around it suggests. In a project with no components of its own, every page starts from nothing, so it reaches for raw Tailwind classes and makes the choices again each time: which blue, how round, how much space. Different days, different choices.

## Fix 1: real components in the project

Give it a button to use, and it stops inventing buttons. The components should be in your project as files, not hidden in a package, because the agent reads files: it sees the props, the variants and the classes, and copies the pattern.

With [Midone UI](/components/) that is one command, and the files are yours:

```sh
npx midone-ui add button field select dialog table
```

## Fix 2: rules it reads

Components alone aren't enough: the agent also needs to know when to use them and what not to write around them. That is a rules file in the project, in plain words. The CLI writes one, `MIDONE.md`, and keeps it up to date as you add components. Two of its rules, as it writes them:

- Use these components for everything they cover. Don't write your own button, field, dialog, dropdown or tabs, and don't add another component library.
- Colors come from `midone.css`, never as raw values or opacities of your own.

Point your agent's own instructions at it (`CLAUDE.md` for Claude Code, `.cursor/rules` for Cursor, `AGENTS.md` for Codex and others): "Read MIDONE.md before writing any interface."

## Fix 3 (optional): let it look things up

An agent that can search your component library doesn't have to guess what exists. Midone UI's MCP server runs on your machine and lets the agent list and search the components and blocks, read their source in your stack, and get the command that adds one:

```sh
claude mcp add midone-ui -- npx -y midone-ui@latest mcp
```

The [MCP page](/docs/mcp/) has the setup for Cursor, VS Code, Codex and Windsurf.

## What changes

The fifth page looks like the first, because both were built from the same pieces under the same rules. You review the logic instead of the look, and when you do want to change the look, you change one component file and every page follows.

## Checklist

- Components as files in the project, not only a package.
- A rules file that says which to use and what not to write.
- Your agent's instructions point at that file.
- Optionally, an MCP server so it can search before it writes.
