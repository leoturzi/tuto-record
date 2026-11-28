---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Keep the whole frontier in mind, but ask **one question per turn**, then wait for the answer. Pick the question whose answer settles the most: the one other decisions hang off, or the one most likely to change the plan. Leave detail questions for later.

Format each question like so:

```
❓ **Q<n>** - **<question title>** (<how many questions are still open on the frontier>)

<question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer. Keep it short: what is being decided, the options if there are several, and why you recommend one. Don't repeat background the user already has.

Every answer reshapes the tree: a settled decision pushes the frontier outward and unblocks questions that depended on it, and can make others moot. Recompute the frontier after each answer and pick the next question. Never ask a question whose answer depends on a decision that is still open.

When the user answers several things at once, or asks to speed up, take what they settled, recompute the frontier, and carry on one question at a time.

Finding _facts_ is your job, never the user's. When a question needs a fact from the environment (filesystem, tools, etc.), look it up, or dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. While a lookup runs, ask a question that doesn't depend on it. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Then give a short summary of every decision, numbered, and do not act on it until the user confirms you have reached a shared understanding.
