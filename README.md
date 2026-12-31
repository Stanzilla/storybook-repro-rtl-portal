# storybook-repro-rtl-portal

Minimal reproduction for `storybook-addon-rtl` 4.0.0 on Storybook 11.1.2 showing that elements rendered via `createPortal(..., document.body)` do not inherit the RTL direction because the addon only sets `dir` on `context.canvasElement`.

## Steps to reproduce

```bash
pnpm install
pnpm test
```

## Expected vs actual

- **Expected:** Both the element inside the canvas and the element portaled to `document.body` have computed `direction: rtl` (either by default or via an option to set `dir` on `document.documentElement`).
- **Actual:** The canvas element has `direction: rtl`, but the portaled element fails with `expected 'ltr' to be 'rtl'`.

