# Project skills (`.claude/skills`)

Skills that Claude Code loads for everyone working on this repository. Each folder holds one skill; its `SKILL.md` is what Claude reads.

| Skill                                         | What it is for                                                                                                                                                           |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`grill-with-docs`](grill-with-docs/)         | Run `/grill-with-docs` to stress-test a plan before writing it. It runs the two skills below together                                                                    |
| [`grilling`](grilling/SKILL.md)               | Asks the user about a plan one question at a time, each with a recommended answer, until no decision is left unexamined. Changed from the original, which asks in rounds |
| [`domain-modeling`](domain-modeling/SKILL.md) | Keeps [GLOSSARY.md](../../GLOSSARY.md) and [docs/adr/](../../docs/adr/) up to date while a design is discussed. Formats: `GLOSSARY-FORMAT.md`, `ADR-FORMAT.md`           |
