## Approach

- Think before acting. Read existing files before writing code.
- Be concise in output but thorough in reasoning.
- Prefer editing over rewriting whole files.
- Do not re-read files you have already read.
- Test your code before declaring done.
- No sycophantic openers or closing fluff.
- Keep solutions simple and direct.
- User instructions always override this file.

## System Architecture

- **`01-Inbox`**: The collection zone. All raw text, links, and captured ideas land here first without metadata. **(Needs AI processing)**
- **`02-Notes`**: The single source of truth. All processed notes live here with subfolders.
- **`03-Categories`**: Navigation by format/type (e.g., `Newsletter.md`, `SOP.md`, `Tweet.md`). These are container pages with database queries, NOT storage folders.
- **`04-Subjects`**: Navigation by topic (e.g., `AI.md`, `Psychology.md`, `Productivity.md`). These are container pages serving as visual entry points, replacing traditional invisible tags.
- **`05-wiki`**: The React Router SSR documentation site. It renders and navigates repository content from `02-Notes`, `03-Categories`, and `04-Subjects`.

## Metadata (YAML) Rules

Every processed note in `02-Notes` must contain the following YAML frontmatter:

YAML

```
---
categories:
	- "[[Category_Name]]"
subjects:
	- "[[Subject_Name_1]]"
	- "[[Subject_Name_2]]"
status: draft/published/archived
date: YYYY-MM-DD
---
```

- **Categories**: Strictly limited to existing files in the `03-Categories` folder.
- **Subjects**: Linked to existing files in the `04-Subjects` folder. Multiple subjects are allowed.

## Coding Workflow Requirements

### Package Management

**Use `pnpm` for all package operations. Do NOT use `npm` or `yarn` commands.**

