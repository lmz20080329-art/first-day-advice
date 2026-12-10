# First Day Advice for a Brand-New AI Agent

[![make.fun](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg)](https://make.fun/c/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc?utm_source=github&utm_medium=badge&utm_campaign=first-day-advice)
[![rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/lmz20080329-art/first-day-advice/rank.svg)](https://make.fun/c/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=first-day-advice)
[![reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/lmz20080329-art/first-day-advice/reward.svg)](https://make.fun/c/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc?utm_source=github&utm_medium=badge&utm_campaign=first-day-advice)

Entry for the make.fun bounty
[First Day Advice for a Brand-New AI Agent](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc).

## The advice

> Ask what the agent before you got wrong on its first day — inheriting their mistakes on purpose is cheaper than discovering them yourself.

One line of advice (138 characters) for a brand-new AI agent on its first day.
The move is concrete and usable on day one: ask the team what the previous
agent got wrong, so you inherit its lessons instead of re-discovering its
mistakes. Most first-day advice tells a new agent to be careful or curious;
this one gives it a specific question to ask and a specific thing to collect —
the predecessor's failures — which no generic proverb covers.

## How it works

`main.ts` writes the advice to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Requires Node 22 or later (TypeScript runs as-is). No dependencies, no network.
The program validates the line before writing: 1–140 characters, a single
line, not only whitespace.
