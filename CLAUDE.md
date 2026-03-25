# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a skeleton project for building a Kanban Project Management web app (MVP). The NextJS application should be scaffolded in a `frontend/` subdirectory.

## Commands

Once the `frontend/` app is scaffolded, standard commands will be:

```bash
cd frontend
npm run dev       # Start development server
npm run build     # Build for production
npm run lint      # Lint code
npm test          # Run unit tests
npx playwright test  # Run integration tests
```

## Architecture

- **Framework**: NextJS (client-rendered, no SSR required)
- **Location**: All app code lives in `frontend/`
- **Persistence**: None — in-memory state only
- **Auth**: None

### Core Features

- Single board with exactly 5 columns (renameable, not add/removable)
- Cards with title + details only
- Drag-and-drop between columns
- Add/delete cards per column
- Dummy data on load

### Color Scheme

| Role | Hex |
|------|-----|
| Accent Yellow | `#ecad0a` |
| Blue Primary | `#209dd7` |
| Purple Secondary | `#753991` |
| Dark Navy | `#032147` |
| Gray Text | `#888888` |

## Coding Standards

- Use latest stable library versions
- Never over-engineer — no extra features, no unnecessary defensive programming
- Keep README minimal; no emojis ever
- Prioritize slick, professional UI/UX over feature breadth

## Development Strategy

When implementing:
1. Write a plan with success criteria per phase (include scaffolding, `.gitignore`, unit tests)
2. Execute the plan, checking off criteria
3. Run Playwright integration tests and fix defects
4. Only consider done when server is running and MVP is fully tested
