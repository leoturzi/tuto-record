# Project skills (`.claude/skills`)

Skills that Claude Code loads for everyone working on this repository. Each folder holds one skill; its `SKILL.md` is what Claude reads.

| Skill                                         | What it is for                                                                                                                                                 |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`grill-with-docs`](grill-with-docs/)         | Run `/grill-with-docs` to stress-test a plan before writing it. It runs the two skills below together                                                          |
| [`grilling`](grilling/SKILL.md)               | Asks the user about a plan in rounds: every question that can be settled now, numbered, each with a recommended answer, until no decision is left unexamined   |
| [`domain-modeling`](domain-modeling/SKILL.md) | Keeps [GLOSSARY.md](../../GLOSSARY.md) and [docs/adr/](../../docs/adr/) up to date while a design is discussed. Formats: `GLOSSARY-FORMAT.md`, `ADR-FORMAT.md` |

## Source and licence

Copied unchanged from [mattpocock/skills](https://github.com/mattpocock/skills) at commit `bbadaa6` (`skills/engineering/grill-with-docs`, `skills/productivity/grilling`, `skills/engineering/domain-modeling`), without their `agents/openai.yaml` files, which only configure other coding agents. MIT License, Copyright (c) 2026 Matt Pocock.

To update a skill, copy the newer version over its folder and change the commit above.

## Rules

- `.gitignore` ignores the rest of `.claude/` (personal settings). Only this folder is committed.
- This project's own rules still apply on top of the skills: an ADR is written only when the decision is hard to reverse, surprising and a real trade-off (see [CLAUDE.md](../../CLAUDE.md)), and plans go in [plans/](../../plans/).
