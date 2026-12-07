---
name: plan-multiple
description: Plan several GitHub issues of this repo at once. Turns a free-text goal into a small Markdown plan in .agents/plans/ that lists tickets by title with a few bullets each, lets the user change it in the file or in chat, and only after an explicit accept creates one issue per ticket with just the title and empty Context and Acceptance criteria headings, plus the ticket's bullets as a planning-notes comment, then reminds the user to add the issues to the right project board. Use when the user runs /plan-multiple or asks to plan or split work into several tickets.
argument-hint: "<free text goal, or a description of an existing plan>"
disable-model-invocation: true
---

# Plan several tickets at once

Turn a larger goal into a set of GitHub issues in three phases:

1. **Plan**: write a small Markdown plan that lists the tickets.
2. **Iterate**: the user changes the plan by editing the file or asking in chat, as often as they like, also across runs.
3. **Accept or cancel**: only after an explicit accept are the issues created; after an explicit cancel the plan is dropped.

The created issues are deliberately empty: just a title plus empty `## Context` and `## Acceptance criteria` headings. The ticket's bullets from the plan are added as a comment on the issue, so `/refine` can use them as input. The user adds the issues to their project board themselves. The issues are filled in later with `/refine #<n>` and built with `/create #<n>`.

## Plan files

Plans live in `.agents/plans/`, which is ignored by git. Never stage or commit a plan file.

- File name: `.agents/plans/<short-description>-plan.md`, where `<short-description>` is a few lowercase, hyphenated words describing what the plan covers, e.g. `.agents/plans/contact-form-plan.md`.
- Format:

  ```markdown
  # Plan: <short description in words>

  Goal: <the user's goal, one or two sentences>

  ## <Ticket title>
  - <what this ticket should do>
  - …

  ## <Next ticket title>
  - …
  ```

- Each `## ` heading is one ticket, and its text is the exact issue title. Tickets are created in the order they appear.
- The bullets are planning notes only: two to four short bullets per ticket. They never go into the issue body; on accept they are posted as a comment on the issue (see step 5).

A plan file stays where it is until the user accepts it (and all issues are created) or explicitly cancels it. Do not delete it in any other situation.

## Input

`$ARGUMENTS` is free text.

- It describes a new goal: start a new plan.
- It refers to an existing plan (by its description, its goal or the tickets in it), or this conversation already worked on a plan: continue with that plan.
- It is empty: if plans exist in `.agents/plans/`, list them and ask which one to continue, or ask for a new goal; if there are none, ask for a goal. Stop.
- It is unclear whether it means an existing plan or a new one: list the existing plans and ask. Stop.

Messages the user sends later in this conversation ("accept", "cancel", "split ticket 2", …) are part of the same run.

## Steps

### 1. Find or start the plan

List `.agents/plans/*-plan.md` and read their titles and goals. Decide from the input (see above) whether to continue an existing plan or start a new one.

When continuing: read the file and show it to the user as it is now, including any edits they made themselves. Then go to **3**.

### 2. Draft a new plan

1. If the goal is too vague to split into tickets, ask the user a few short questions in chat first.
2. Split the goal into tickets that can each be refined and built on their own, in a sensible build order. Prefer a few well-scoped tickets over many tiny ones.
3. Write titles the way the issues should be titled: short, imperative, specific (`Add contact form with email delivery`, not `Contact`).
4. Pick a short description, create `.agents/plans/` if it does not exist, and write the plan file. If a file with that name already exists, pick another description; never overwrite an existing plan.

### 3. Show the plan and wait

Show the plan file path and its contents, then ask the user to:

- **accept** it to create the issues,
- ask for **changes** in chat or edit the file directly, or
- **cancel** it to delete the plan.

Do not create any issue on this step. Anything other than an explicit accept or cancel is a request for changes, or a question to answer.

### 4. Apply changes

Before every change, re-read the plan file: the user may have edited it in between, and their edits win. Apply the requested change to the file, show the updated plan, and go back to **3**.

If the user ends the conversation without accepting or cancelling, leave the file as it is. Running `/plan-multiple` again with a description of the plan picks it up.

### 5. Accept: create the issues

Only on an explicit accept ("accept", "akkoord", "yes, create them", or similar).

1. Re-read the plan file and take the tickets from the current contents: every `## ` heading, in order. If the file is missing or has no tickets, tell the user and stop.
2. Resolve `owner/repo` from `git remote get-url origin`.
3. If no GitHub MCP tools are available, stop and tell the user to add the server (see the `refine` skill for the command). Keep the plan file.
4. Create one issue per ticket, in order, with `issue_write` method `create` (older servers: `create_issue`):
   - `title`: the ticket heading text, exactly.
   - `body`, and nothing else:

     ```markdown
     ## Context

     ## Acceptance criteria
     ```

   Do not add labels, assignees, milestones or the bullets from the plan to the issue itself.
5. Right after creating each issue, and before creating the next one, add the ticket's bullets as one comment with `add_issue_comment`. If the ticket has no bullets, skip the comment. The comment `body` is:

   ```markdown
   Planning notes:

   - <bullet>
   - …
   ```

   Copy the bullets exactly as they are in the plan. Do not add any `<!-- refine:claude …` marker: these notes should count as the user's input for `/refine`.
6. If creating an issue or its comment fails, stop right there and do not retry. Keep the plan file unchanged. Tell the user which issues were already created (number, title, link, and whether each one got its comment), which ticket failed, at which step, and the error. Tell them to remove the created tickets from the plan before accepting again, to avoid duplicates. If only the comment failed, they can add the notes to that issue by hand.
7. When every issue and comment is created, delete the plan file.

Reply with the created issues in plan order (`#<n> <title>` with links), and suggest refining each with `/refine #<n>`.

End the reply with a reminder that new issues do not show up on a GitHub Project board by themselves: the user should add them to the right project themselves (on the board: **+ Add item**, pick the repo and select the new issues, or from each issue's **Projects** sidebar). Do not try to add them to a board yourself: the user's token can't access their personal Projects.

### 6. Cancel

Only on an explicit cancel ("cancel", "drop the plan", or similar). Delete the plan file, create no issues, and confirm to the user which plan was cancelled.
