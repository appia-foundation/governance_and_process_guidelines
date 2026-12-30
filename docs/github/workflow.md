---
sidebar_position: 3
title: Issues, Labels and Branches
---

<Summary>

Each issue moves through `status:` labels from submission to decision. Agreed changes reach the working draft by pull request into the task force or specification branch, and the baseline by pull request into `dev`, merged by the Chair or Vice Chair after WG approval. `main` changes only after Steering Committee Final Approval. The diagrams are on [Working in GitHub](overview.md).

</Summary>

## Issue status

| Label | Meaning | Who sets it |
| --- | --- | --- |
| `status:new` | Raised; awaiting triage | Automatic |
| `status:editor-review` | Being looked at by the editors, or being revised | Editors |
| `status:needs-wg-decision` | On, or waiting for, the WG agenda | Editors or Chair |
| `status:accepted` | Agreed by the WG; a pull request will implement it | Chair or editors, after the decision |
| `status:not-accepted` | Considered and not accepted; closed with the reason | Chair or editors, after the decision |
| `status:blocked` | Waiting on something else | Editors |

Proposed addition: a `contribution` label, and a `late` label for items submitted after the deadline. **[TO CONFIRM]**

A decision label is only set after a WG decision, and the issue carries a comment with the decision, date and link to the minutes.

## Branches

See the [branch model](overview.md#branches). In short: work happens on task force or specification branches; only the Chair or Vice Chair merges into `dev` or `main`.

## From contribution to baseline

The six steps, from issue to merge into `dev`, are shown on [Working in GitHub](overview.md#from-issue-to-baseline). Editors use the **Request WG approval** issue form to ask the WG to approve a specification branch into `dev`.

## Pull requests from contributors

A contributor who is not an editor can propose exact text by opening a pull request into the spec branch. It is reviewed like any contribution. Merging it into the spec branch implements a decision; it does not make the decision. The editors do not merge a contributor's substantive pull request until the WG has agreed it.

## Reviewing on GitHub

- Comment on specific lines of a pull request using **Files changed**.
- Use **suggested changes** for small wording fixes; the author can accept them in one click.
- Use **Request changes** only for something you would object to in the meeting, and say why.
- Resolve a conversation only when the person who raised it is content, or the WG has decided.
