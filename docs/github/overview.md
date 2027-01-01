---
sidebar_position: 1
title: Working in GitHub
sidebar_label: Working in GitHub
hide_table_of_contents: true
---

import TaskCards, {Task} from '@site/src/components/TaskCards';
import {BranchModel} from '@site/src/components/GitFlow';

<Summary>

GitHub is the record: every contribution, comment, decision, working draft and baseline lives there, so everyone sees the same thing. Email and chat only point to it. Select a step or a task to see exactly how to do it in the browser; use the arrows to move on. New to GitHub? Start with **Set up your account**, and practise in the [Member Test Repository](member-test-repository.md).

</Summary>

<TaskCards groups={[
  {id: 'from-issue-to-baseline', label: 'From issue to baseline', layout: 'flow', colour: 'var(--stage-5)', intro: 'How every change reaches the agreed text. Nothing substantive reaches the baseline without a WG decision.'},
  {id: 'getting-started', label: 'Getting started', note: 'Once, before your first contribution', colour: 'var(--stage-1)'},
  {id: 'more-for-everyone', label: 'More for everyone', colour: 'var(--stage-4)'},
  {id: 'for-editors', label: 'For editors', note: 'Maintaining a specification', colour: 'var(--role-editor)'},
  {id: 'for-chairs', label: 'For Chairs and task force leads', colour: 'var(--role-chair)'},
  {id: 'reference', label: 'Reference', colour: 'var(--stage-9)'},
]}>

<Task id="raise-an-issue-using-a-template" group="from-issue-to-baseline" who="Contributor" title="Issue raised" summary="Using the repository's issue form, so it has the right fields and labels." help={{label: 'Creating an issue', url: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue'}}>

1. Open the repository and click the **Issues** tab.
2. Click the green **New issue** button.
3. Choose the form that fits (for example **Contribution**, **Review comment** or **General question**).
4. Fill in the form. Fields with a red asterisk are required. If it asks which specification, choose it: the labels and the right editors follow automatically.
5. To attach a document, drag it into a text box, or paste a link. Say which version you are proposing.
6. Click **Create** (on some screens, **Submit new issue**).

Your issue now has a number, for example **#61**: use it whenever you refer to it ("see #61"). If the process asks for it, email the WG list with the link.

</Task>

<Task id="comment-on-an-issue" group="from-issue-to-baseline" who="WG Participants" title="Discussed on the issue" summary="Questions, support and concerns go on the issue, where everyone can see them.">

1. Open the issue (**Issues** tab, then its title).
2. Scroll to **Add a comment** at the bottom.
3. Type your comment. Type `@` and a username to notify someone, or `#` and a number to link another issue.
4. Click **Comment**.

Keep comments on the issue rather than in email, so everyone sees the same discussion.

If the discussion ends without a change to the text, the outcome is recorded on the issue and it is closed. If the text should change, go to step 3.

</Task>

<Task id="propose-a-change-to-the-baseline-text" group="from-issue-to-baseline" who="Contributor or editor" title="Pull request raised" summary="When the discussion shows the text should change. It links the issue." help={{label: 'Editing files', url: 'https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files'}}>

You do not need to be an editor: GitHub keeps your change separate until the Working Group agrees it.

1. **Raise a Contribution issue first**, so your proposal has a number and is on the record.
2. Open the **Code** tab and use the branch dropdown (top left) to choose the specification's branch, for example `spec/06-…`. Ask an editor if unsure.
3. Open the specification file and click the **pencil icon** (Edit this file).
4. Make your change, and check it in the **Preview** tab.
5. Click **Commit changes…**, write a short message (for example "Spec 06 clause 5.2: clarify logging requirement"), choose **Create a new branch for this commit and start a pull request**, then **Propose changes**.
6. Check that **base** is the specification's branch. In the description, write `Contribution #61` (your issue number) to link the two.
7. Click **Create pull request**.

No write access? GitHub makes a personal copy (a "fork") at step 3; the steps are otherwise the same. Your pull request does **not** change the agreed text: an editor merges it only after the WG decides.

</Task>

<Task id="review-a-pull-request" group="from-issue-to-baseline" who="All WG members" title="Reviewed by the WG" summary="Comments and suggested changes on the pull request, within the review period." help={{label: 'Pull request reviews', url: 'https://docs.github.com/en/pull-requests/reference/pull-request-reviews'}}>

1. Open the **Pull requests** tab and click the pull request.
2. Click **Files changed**: removed text is red, added text green.
3. To comment on a line, hover over it, click the blue **+**, type and click **Start a review** (or **Add single comment**).
4. To suggest exact wording, click the **suggestion** icon in the comment box and edit the text; the author can accept it in one click.
5. Click **Review changes** (top right), write a summary and choose **Comment**, **Approve**, or **Request changes** (only for something you would object to in the meeting, with your reason).
6. Click **Submit review**.

Resolve a conversation only when the person who raised it is content, or the WG has decided.

</Task>

<Task id="approved" group="from-issue-to-baseline" who="Working Group" title="Approved" summary="Consensus with no sustained objection, or a vote. Recorded in the minutes and on the issue.">

1. The WG decides, at a meeting or in a **call for consensus** held in a review issue: see [Decision-making](../governance/decision-making.md) and [Reviews and votes](../governance/review-issues.md).
2. The Chair posts the decision on the issue: the outcome, the date and a link to the minutes.
3. The issue's status label is updated (see **Issue labels explained** below), and the pull request is labelled `wg-approved`.

A decision label is only ever set after a recorded WG decision.

</Task>

<Task id="merge-into-dev" group="from-issue-to-baseline" who="Chair or Vice Chair only" title="Merged into the baseline" summary="Merged into dev. The new baseline version is announced.">

1. Check the decision is recorded in the minutes and on the issue.
2. Open the pull request into `dev`, apply the `wg-approved` label, and click **Merge pull request**.
3. Record the new baseline version (commit or date) on the issue and in the minutes, and announce it to the WG.

Only the Chair or Vice Chair merges into `dev` or `main`. See **How the branches work** below.

</Task>

<Task id="before-you-start" group="getting-started" icon="🚀" title="Set up your account" summary="Account, access, notifications and a safe place to practise.">

1. **Create a GitHub account** if you do not have one, at [github.com/signup](https://github.com/signup). Use your work email.
2. **Ask for access.** Send your GitHub username to the [repository administrator](../roles/repository-administrator.md), who adds you to the right team. Accept the email invitation.
3. **Set your notifications** so you are not flooded: open the repository, click **Watch** (top right) and choose **Participating and @mentions**.
4. **Practise** (optional) in the [Member Test Repository](member-test-repository.md), the Appia sandbox.

</Task>

<Task id="terminology" group="getting-started" icon="📖" title="GitHub terms explained" summary="Repository, issue, branch, pull request, merge and more, in one table.">

| Term | Meaning in this process |
| --- | --- |
| **Repository** ("repo") | The version-controlled project: specification source, issues and full change history. |
| **Issue** | A numbered page for one topic: a contribution, a comment, a question or a request. |
| **Issue form** | A structured template used when opening an issue; its fields drive labels and assignment. |
| **Branch** | An independent line of work. Each task force or specification has its own branch; `dev` holds the baseline and `main` published releases. |
| **Baseline** | The text the Working Group has agreed to work from. See [The baseline](../governance/baseline.md). |
| **Commit** | A saved change, with a short message saying what changed and why. |
| **Pull request** ("PR") | A proposal to move changes from one branch into another, shown line by line so people can comment before anything is accepted. |
| **Merge** | Accepting a pull request, so its changes become part of the target branch. |
| **Label** | A coloured tag, such as `status:needs-wg-decision`, showing what an issue is and where it is in the process. |
| **@mention** | Typing `@` and a username in a comment notifies that person. |

</Task>

<Task id="respond-to-a-review-or-vote" group="more-for-everyone" icon="🗳️" title="Respond to a review or vote" summary="Comment, object or vote before the closing date.">

1. Click the link in the Chair's email and read the material.
2. Check the **closing date** at the top of the issue.
3. Post in the box at the bottom and click **Comment**: one comment per point, saying whether it is a **comment** or an **objection**. For a vote, post one comment: **[Member organisation]: Yes** or **[Member organisation]: No**.
4. Do not reply to the email: only comments on the issue count.

After the closing date the issue is **locked**. The Chair or task force lead then replies to each comment. See [Reviews and votes in GitHub issues](../governance/review-issues.md).

</Task>

<Task id="find-things" group="more-for-everyone" icon="🧭" title="Find things" summary="Issues for one specification, what is up for decision, search.">

- **Issues for one specification:** on the Issues tab, click **Labels** and choose the specification's label.
- **What the WG will decide next:** filter by the `status:needs-wg-decision` label, or use the project board.
- **Search:** type a word from the title, or an issue number, in the search box on the Issues tab.

</Task>

<Task id="edit-your-specifications-working-draft" group="for-editors" icon="🛠️" title="Edit the working draft" summary="Commit agreed or editorial changes to your specification's branch.">

1. Open the **Code** tab and switch to **your specification's branch**.
2. Open the file and click the **pencil icon**.
3. Make the change. Keep each commit to one decision or one tidy-up.
4. Click **Commit changes…**, write a message saying what and why (for example "Implements #61, as agreed 13 January"), choose **Commit directly to the spec/… branch** and click **Commit changes**.

Only commit directly to your own specification's branch, and only for editorial changes or changes the WG has agreed. See [what editors may and may not do](../roles/editors.md).

</Task>

<Task id="keep-your-branch-up-to-date" group="for-editors" icon="🔄" title="Keep your branch up to date" summary="Bring approved work from dev into your branch.">

1. **Pull requests** tab, then **New pull request**.
2. Set **base** to your specification's branch and **compare** to `dev`.
3. If GitHub says there is nothing to compare, you are up to date. Otherwise click **Create pull request**, then **Merge pull request**.

</Task>

<Task id="handle-a-contributors-pull-request" group="for-editors" icon="🤝" title="Handle a contributor's pull request" summary="Analyse it, wait for the WG, then merge or implement.">

- Read it in **Files changed** and post your analysis as a comment before the meeting.
- Do **not** merge a substantive change until the WG has agreed it. After the decision, merge it (or make the agreed version yourself) and say so on the issue.
- If two people changed the same lines, GitHub reports a **conflict**: click **Resolve conflicts**, choose the text to keep, then **Mark as resolved** and **Commit merge**. Ask in a comment if unsure.

</Task>

<Task id="triage-issues" group="for-editors" icon="🏷️" title="Triage issues" summary="Set labels and assignees, and record decisions.">

- Click the gear next to **Labels** (right-hand side) to change the status label.
- Click the gear next to **Assignees** to assign the issue.
- Record any WG decision in a comment, with the date and a link to the minutes.

</Task>

<Task id="ask-the-wg-to-approve-the-working-draft-as-the-new-baseline" group="for-editors" icon="✅" title="Ask the WG to approve a new baseline" summary="Pull request from your branch into dev, for WG approval.">

1. Make sure your branch is up to date with `dev`.
2. Open a **Request WG approval** issue saying what the WG is asked to approve.
3. Open a pull request from your specification's branch into `dev`, and link the issue.
4. Add it to the WG agenda. After the WG approves with no objections, the **Chair or Vice Chair** merges it. Do not merge it yourself.

See the [branch model](#how-the-branches-work).

</Task>

<Task id="run-a-review-or-vote" group="for-chairs" icon="⏳" title="Run a review or vote" summary="Open the issue, announce it, lock it at the close, respond." help={{label: 'Locking conversations', url: 'https://docs.github.com/en/communities/moderating-comments-and-conversations/locking-conversations'}}>

1. **Issues → New issue**, choose the **Review** or **Electronic vote** form (or use the [review and vote issue text](../templates/review-issue.md)).
2. Fill in the material, the question and the **closing date and time** (UTC), then click **Create**.
3. Email the WG list with the link ([emails E4 or E5](../templates/emails.md)).
4. At the closing time, post the closing comment, then in the right-hand sidebar click **Lock conversation** and confirm.
5. Reply to each comment, post the outcome, change the label, and click **Close issue**.

</Task>

<Task id="formatting-text" group="reference" icon="🔤" title="Format text (Markdown)" summary="Headings, bold, lists, links and references." help={{label: 'Basic writing and formatting syntax', url: 'https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax'}}>

| You type | You get |
| --- | --- |
| `# Heading`, `## Subheading` | Headings |
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `- item` | A bulleted list |
| `1. item` | A numbered list |
| `[link text](https://example.com)` | A link |
| `#61` | A link to issue 61 |
| `@username` | A notification to that person |

</Task>

<Task id="learn-more" group="reference" icon="🎓" title="Learn more" summary="GitHub's own tutorials and free courses.">

| Resource | What it covers |
| --- | --- |
| [Hello World](https://docs.github.com/en/get-started/using-github/hello-world) | 15-minute tutorial: repository, branch, commit, pull request, merge |
| [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) | How branches and pull requests fit together |
| [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) | Commenting, suggesting and approving |
| [GitHub Skills](https://skills.github.com/) | Free interactive courses, including Introduction to GitHub |

Stuck? Open a **General question** issue, or contact the [repository administrator](../roles/repository-administrator.md).

</Task>

<Task id="how-the-branches-work" group="reference" icon="🌿" title="How the branches work" summary="Task force branches, dev (the baseline) and main (published), and who merges.">

<BranchModel />

| Branch | Holds | Who merges |
| --- | --- | --- |
| Task force or specification branch, e.g. `spec/01-…` | Work in progress for one specification or task force | Its editors or task force lead |
| `dev` | The **baseline**: WG-approved text only | **Chair or Vice Chair only**, after WG approval with no objections |
| `main` | Published Final Deliverables | Chair or Vice Chair, after Steering Committee Final Approval |

</Task>

<Task id="issue-status" group="reference" icon="🏷️" title="Issue labels explained" summary="The status labels an issue moves through, and who sets them.">

| Label | Meaning | Who sets it |
| --- | --- | --- |
| `status:new` | Raised; awaiting triage | Automatic |
| `status:editor-review` | Being looked at by the editors, or being revised | Editors |
| `status:needs-wg-decision` | On, or waiting for, the WG agenda | Editors or Chair |
| `status:accepted` | Agreed by the WG; a pull request will implement it | Chair or editors, after the decision |
| `status:not-accepted` | Considered and not accepted; closed with the reason | Chair or editors, after the decision |
| `status:blocked` | Waiting on something else | Editors |

Also used: `contribution`, `late` (submitted after the deadline) **[TO CONFIRM]**, `review-open`, `review-closed`, `vote` and `wg-approved`.

</Task>

<Task id="repositories" group="reference" icon="🗂️" title="Which repository?" summary="Where each specification, task force and document lives.">

| Repository | Holds |
| --- | --- |
| `core-specifications` | The Appia core specifications, their issues, pull requests and project board |
| `TF-Conformity-Assessment` | The Conformity Assessment task force's documents and issues |
| `Appia_Working_Group_Procedures` | The WG procedures that this guide explains |
| `governance_and_process_guidelines` | This guide |
| [`member-test-repository`](member-test-repository.md) | A sandbox to practise issues, pull requests and reviews |

Specification repositories are **private** until the Project decides to make them public ([Project Charter §14](../governance/membership-agreement.md#pc-14)). Each has issue forms: see [which repository has which](../contributions/overview.md#issue-forms-in-every-repository).

</Task>

</TaskCards>
