# Issue tracker: Linear

Issues and specs for Pharus live in Linear, in the **Daily Work** workspace
(`linear.app/bgmartins-daily-work`), project **Pharus**, team **Daily Work** (key `DAI`). The team
holds other projects too, so every query and every new issue must be scoped to the Pharus project.

More than one Linear account may be connected. Before the first write of a session, call `whoami`
on the Linear connector you plan to use and confirm its workspace is **Daily Work**; never write
to another workspace (e.g. te-inscreve).

## Conventions

- **Create an issue**: `save_issue` with `team: "DAI"`, `project: "Pharus"`, `title` and
  `description` (Markdown, real newlines). Before creating, search with
  `list_issues(project: "Pharus", query: "...")` to avoid duplicates.
- **Read an issue**: `get_issue` with the identifier (e.g. `DAI-123`), then
  `list_comments` for the discussion; `get_issue` does not include comments.
- **List issues**: `list_issues(project: "Pharus")`, filtered with `label`, `state`, `assignee`.
  Follow `cursor` while `hasNextPage` is true.
- **Sub-issue of a parent**: `save_issue` with `parentId: "DAI-<n>"`.
- **Blocking**: Linear's native relations. `save_issue` with `blockedBy: ["DAI-<n>"]` (or
  `blocks`). A ticket is unblocked when every blocker is in a completed or canceled state.
- **Comment on an issue**: `save_comment` on the issue.
- **Apply / remove labels**: `save_issue` with `addLabels` / `removeLabels` (never `labels`,
  which replaces the whole set).
- **Statuses** (team `DAI`): `Backlog`, `Todo`, `In Progress`, `Done`, `Deployed`, `Canceled`,
  `Duplicate`.
- **Close**: post the explanation with `save_comment`, then `save_issue` with `state: "Done"`
  (or `"Canceled"` for won't-do, `duplicateOf` for duplicates).

Write issue titles and descriptions in pt-BR, using the domain vocabulary from `AGENTS.md`.

## When a skill says "publish to the issue tracker"

Create a Linear issue in the Pharus project, as in **Create an issue** above.

## When a skill says "fetch the relevant ticket"

Read it as in **Read an issue** above.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single issue with **child** issues as sub-issues. The
`wayfinder:*` labels don't exist in Daily Work yet: create each with `save_issue_label` the first
time it's needed.

- **Map**: an issue in the Pharus project labelled `wayfinder:map`, holding the Notes /
  Decisions-so-far / Fog body.
- **Child ticket**: a sub-issue of the map (`parentId`), labelled `wayfinder:<type>`
  (`research`/`prototype`/`grilling`/`task`). Once claimed, assigned to the driving dev.
- **Blocking**: see **Blocking** under Conventions.
- **Frontier query**: `list_issues(parentId: "<map>")`, keep open issues with no assignee and no
  open blocker, in map order; the first wins.
- **Claim**: `save_issue` with `assignee: "me"`, the session's first write.
- **Resolve**: `save_comment` with the answer, `save_issue` with `state: "Done"`, then add a
  context pointer (gist + link) under the map's `## Decisions so far` heading.
