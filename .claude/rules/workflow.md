<!-- claude-harness base layer, shared by every template. Loaded at launch (no `paths`). -->

# Workflow

Forge flow: anvil tracks the work, OpenSpec holds the decisions.

- **anvil** (`anvil` CLI, `anvil@anvil-hq` plugin) only tracks: priority, status, blockers and
  the journal that carries one session into the next. The session starts with its briefing.
- **OpenSpec** holds what the project decided: current requirements and business rules
  (`openspec/specs/`), why a change is made (`proposal.md`), technical decisions (`design.md`)
  and implementation tasks (`tasks.md`). A decision made in a session is written there; the
  journal only mentions it. `docs/architecture.md` describes the current structure, and a change
  that alters it updates that file in its last group of tasks.

Every request goes through these steps:

1. **Focus.** Tie the request to an anvil item. If it is not trivial and has no item, say it is
   off-priority and offer to note it in the inbox and go back to the focus, unless the user
   decides to switch.
2. **Explore** read-only and resolve doubts before changing anything (`/opsx:explore` if needed).
3. **Classify** and say the level in one line, with the signal that decided it; the user may
   change it. Take the lowest level whose signals all hold:
   - **Trivial:** no change of behaviour (typo, copy, formatting, a dependency bump). Implement
     directly.
   - **Small:** changes behaviour, but one agent's area covers it, it touches about three files
     (specs aside) and adds no route, command, public API, data model, dependency or business
     rule. Plan in one paragraph, the user's OK, then that agent implements it, test first if
     there is logic. No OpenSpec change; if it outgrows these signals, stop and propose Normal.
   - **Normal:** a bounded feature. `/opsx:propose` (proposal, delta, tasks; `design.md` only for
     a technical decision) → the user reviews → `/opsx:apply` test first → `/opsx:archive`.
   - **Risky:** exposed to the Internet, authentication, personal data. Normal plus
     `/opsx:explore`, `design.md`, a full review, `/opsx:verify` and the `code-reviewer` agent.

   Trivial or Small that changes what a spec in `openspec/specs/` describes: update the spec.

4. **Track.** The item goes to doing and names the OpenSpec change, if there is one. One item
   per change: its steps are the phases only, the tasks stay in `tasks.md`.
5. **Implement** task by task, each one through the review loop in `.claude/rules/commits.md`.
   Normal and Risky: you orchestrate, and each task goes to the agent `tasks.md` names (the rules
   are in `openspec/config.yaml`). Check each anvil step when it is completed; if something
   blocks, set the item to blocked with the reason.
6. **Close with proof:** the definition-of-done commands, the PR and the change archived, if
   any. The item goes to done only when the user confirms the merge.
7. **End of session:** the user runs `/anvil:wrap-up`, which checks the items against what was
   done and writes the journal note.

Without asking you may move an item to doing or blocked and check steps. Always ask before
creating an item, closing one (done or cancelled) or skipping a step. Change items only with the
`anvil` CLI, never by editing its files.
