import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-shot TypeScript prompt formula: a single reusable prompt that sets a
// staff-engineer bar (explicit bans, tests-first, verifiable ship gate) and
// stays adaptable to any TypeScript feature through [BRACKETS].
const FORMULA =
  "You are a senior TypeScript engineer shipping production code. " +
  "Build [FEATURE] for [APP] on [STACK] in one pass. " +
  "Non-negotiables: strict mode on; never use any, as any, @ts-ignore, or non-null assertions; " +
  "every function has an explicit return type; keep functions small, pure, under 40 lines; " +
  "validate all external input at the boundary; handle each failure path explicitly - never swallow errors, no TODOs, stubs, or placeholders; " +
  "add no new dependency without a one-line justification. " +
  "Tests first: cover every branch and edge case before the code counts as done. " +
  "Ship gate: run npm run build, npm run lint, and npm test, then paste the FULL output of all three - all green, zero warnings. " +
  "If anything is red, fix it and re-run until green; never call it shipped while any run is red. " +
  "End with two lists: what is verified, and what is NOT verified. " +
  "Adapt: fill in every [BRACKET]; drop rules that do not fit, but never the build+lint+test gate. " +
  "Prototype: gate plus no-any rule only.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
