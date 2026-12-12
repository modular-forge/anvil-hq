<!-- claude-harness base layer, shared by every template. Loaded at launch (no `paths`). -->

# Commits and review

Work on a branch, never on `main`. One logical change per commit, usually one OpenSpec task.

Review loop, for every task (or every group of OpenSpec tasks run in parallel):

1. Finish the task and run the definition of done.
2. Read your own diff for debug code, TODOs and unrelated changes, then run the `code-reviewer`
   agent and fix what it finds.
3. Stop. Summarise what changed, the real check results and what the user should look at. The
   user reviews locally (`git diff`).
4. Commit only after the user's OK. If they ask for changes, apply them and go back to step 1.

Commit message: Conventional Commits with the type's emoji in front, imperative subject under
72 characters (aim for 50) with no final period, a body that explains why when it is not obvious,
and the anvil item as a trailer:

```
✨ feat(contact): validate email after first blur

Errors shown while typing felt hostile; they now appear once the field loses focus.

Refs: <ITEM-ID>
```

| Type       | Emoji | For                         |
| ---------- | ----- | --------------------------- |
| `feat`     | ✨    | New feature                 |
| `fix`      | 🐛    | Bug fix                     |
| `docs`     | 📝    | Documentation only          |
| `style`    | 🎨    | Formatting, no logic change |
| `refactor` | ♻️    | Restructure, same behaviour |
| `perf`     | ⚡️    | Performance                 |
| `test`     | ✅    | Tests                       |
| `build`    | 📦️    | Build system, dependencies  |
| `ci`       | 👷    | CI                          |
| `chore`    | 🔧    | Maintenance, configuration  |
| `revert`   | ⏪️    | Revert a commit             |

A breaking change adds `!` after the type or scope and a `BREAKING CHANGE:` footer. Use the
Unicode emoji, never `:shortcodes:`.

Pull request and merge, once the user says the cycle is fine:

1. Normal and Risky: `/opsx:archive` on the branch, so the specs change in the same PR. Check
   every commit subject (`git log main..HEAD --format=%s`) against the format above.
2. `git push -u origin HEAD` (the `pre-push` hook blocks `main` and runs `npm run check`).
3. `gh pr create`: title in the commit format (it becomes the merge commit message); body with
   the anvil item, the OpenSpec change, a short summary and the definition-of-done results.
4. Ask to merge with `gh pr merge <number> --merge`. The permission prompt is the user's final
   approval; never use `--admin`, `--squash` or `--rebase`.
5. After the merge: `git switch main && git pull`, and propose closing the item with the PR as
   evidence.
