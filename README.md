# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Gyokuen01/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Gyokuen01/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes out a reusable prompt formula: the text a
developer pastes to an AI coding agent to produce a clean, zero-bug
TypeScript app in a single pass.

## The formula

The program prints one flowing prompt built from five parts:

1. **Role** — a senior TypeScript engineer shipping production code, with
   `[APP]`, `[FEATURE]` and `[STACK]` placeholders to fill in.
2. **Hard rules** — strict mode, no escape hatches (`any`, `as any`,
   `@ts-ignore`, non-null assertions), explicit return types, short pure
   functions, boundary validation, every failure path handled openly, no
   TODOs, stubs or placeholders, and no new dependency without a one-line
   reason.
3. **Tests first** — every branch and edge case covered before code counts
   as finished.
4. **Ship gate** — `npm run build`, `npm run lint` and `npm test` must all
   pass with zero warnings, and the agent pastes their full output as proof;
   nothing is "shipped" while a run is red. It closes with two lists: what
   is verified, and what is not verified.
5. **Adapt** — fill every `[BRACKET]`, drop rules that do not fit the
   project, but never drop the build, lint and test gate. A prototype
   variant keeps only the gate and the no-`any` rule.

## Run

```sh
node main.ts
```

This writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`).

## License

MIT — see [LICENSE](LICENSE).
