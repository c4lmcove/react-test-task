# Recipes Explorer — Frontend Live Task (90 min)

A small React app listing recipes (`/recipes`) with a details page (`/recipes/:id`).

**Stack:** React 19, Redux Toolkit, React Router v5, axios, lodash, clsx/classnames, rc-* (menu, dropdown, dialog), SCSS, rsbuild.

**API:** DummyJSON — `GET /recipes?limit=10&skip=0`, `GET /recipes/{id}` (`https://dummyjson.com`)

```bash
npm install
npm run dev
```

## Starting point

Implemented: both pages, Redux store and slices, basic paging UI, an example `rc-dialog`, loading/error/empty states, real API integration.

Intentionally missing (this is the task): URL query sync, request cancellation / stale-response protection, real sorting, search behavior decisions, normalized entities or caching.

## Your task

Pick **one Main** option and **one Optional** option. If you finish early, improve UX or code quality wherever you think it matters most.

### Main options

**A — URL-driven list state.** Reflect and restore list state via query params: `q`, `page`, optionally `pageSize` and sorting.
- URL updates as state changes; refresh restores the same state; back/forward work correctly.

**B — Async correctness for search.** Decide client- vs server-side search and handle the request lifecycle.
- Rapid typing never shows outdated results; loading/error states stay predictable; logic lives outside UI components.

**C — Sorting.** Implement the "Sort (TODO)" rc-* dropdown, client- or server-side.
- Sorting visibly changes the list, is stored in Redux, and composes with paging/search.

**D — State modeling.** Normalize recipes by id and/or cache recipe details.
- Clear explanation of the new state shape; list and details stay consistent; no complexity beyond what this app size warrants.

### Optional options

1. Page size selector (10 / 20 / 50)
2. Better error handling and retry
3. UI polish (skeletons, layout)
4. Favorites (Redux-managed, optional persistence)
5. Performance hygiene (memoized selectors, fewer rerenders)

## Format and evaluation

Collaborative session, roughly 10 min planning / 60 min implementing / 20 min walkthrough. Google and AI tools are fine — we care about how you reason, structure code, and explain tradeoffs.

We evaluate correctness and predictable UI states, Redux state modeling and separation of concerns, async reasoning and data flow, readability, and your ability to explain tradeoffs and next steps. We do **not** evaluate pixel-perfect UI, feature count, typing speed, or framework trivia.

In the walkthrough, be ready to explain what you implemented and why, tradeoffs made for time, and what you'd improve next in a real project.

Ask questions during the session if anything is unclear — that's part of the evaluation.
