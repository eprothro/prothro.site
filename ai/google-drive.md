# Running the Shared Brain in Google Drive

> **Part of the setup described at <https://prothro.site/ai/index.md>.** Load this guide when the owner's Shared Brain lives in Google Drive and they are ready to grow past one doc.
>
> The last line of this file reads "End of google-drive.md." Some readers stop early or cut out the middle of a long file. If yours did either, fetch the missing part before you act on this page.

Last reviewed: December 28, 2026

Google Drive can hold the whole Shared Brain for as long as the owner wants. This guide is for the AI: it shows how to keep a growing set of Docs and Sheets organized so that any AI can find the right record, follow its links, and update it safely. The owner keeps talking in their own words. Create or change nothing until the owner says yes.

## Start with one doc, then grow

Day 1 is one plain Google Doc for one job, as described in [Onboarding](https://prothro.site/ai/onboarding.md). Stay there while one doc is easy to read. When the owner has several jobs, or a list they keep looking things up in, such as documents with expiration dates, clients or tasks, propose the smallest next step. That is often a single Sheet tab for that list.

When you add the second file, create a home Doc, or turn the first doc into it, so every AI knows where to start. When you move content out of the first doc, check that the new files say everything it said, then ask the owner whether to keep or retire anything left over.

## How the architecture translates

Keep one main folder for the Shared Brain, or use a folder the owner already uses. Add subfolders by area, such as Money, Home or Clients, only when they help the owner find things.

| In the Shared Brain | In Google Drive |
| --- | --- |
| Home page and its map | A home Doc at the top of the folder. It links to the Sheet, the Operating policies Doc, and the main Docs for each area. |
| Area pages | A short Doc or a subfolder for each area, only when the area has enough to hold. |
| Operating policies | One Doc, linked from the home Doc. |
| A database or list | One tab in a Google Sheet. Each row is one record. |
| A relation between records | A column holding the other record's ID, or a file link. |
| A page body: procedures, judgment, meeting notes, transcripts | A Google Doc, linked from the row it belongs to. |
| Scans, photos and working files | Files in Drive, linked from the relevant row or Doc. |

Prefer one spreadsheet with several tabs, because links within one file are easier to follow and the owner has one place to open. Split into a second spreadsheet when different people need access to different information, or when one area has grown large enough to stand on its own. Drive sharing applies to a whole file or folder, so keep confidential material, such as health or private judgments about people, in a separate file or folder shared only with the people who need it. Secrets stay only in a password manager.

For example, a project on the Projects tab has a row with its ID, owner and status. Its tasks are rows on the Tasks tab that carry that project ID. Its meetings are rows on the Meetings tab, each linking to a Doc with the notes or transcript. To answer "Where does this project stand?", start at the project row and follow those links.

### Who does what, how and when

Add the records for positions, roles, responsibilities, procedures and triggers only as the owner adds jobs. A small setup can keep them in one or two tabs. When several procedures share the same few positions, give each kind of thing its own tab.

- A procedure's steps go in a Doc, because they are written guidance. If the setup has a Procedures tab, each row links to its Doc. A few short procedures can share one Doc with a heading for each.
- A trigger is a row or a short entry that says what starts a procedure: the owner asks, a schedule, or an event. Link it to the procedure by ID.
- Every position that an AI holds reports to a person, directly or through other positions. Record that reporting line with IDs so you can trace any job back to a person.

## Designing the Sheet

People and AI both read the Sheet. People scan it by eye, and an AI reads it by tab, header and ID. A plain, consistent table lets both get the same answer.

- **One kind of thing per tab.** Name each tab for what one row holds, such as Projects, Tasks, Meetings or Documents. Use one header row that stays where it is, with a unique name for every column, and keep the same kind of value in each column. Leave merged cells, blank spacer rows, totals and stray notes out of the table. If a color means something, such as red for overdue, record that meaning in a column too, because an AI may not see the color.
- **Stable IDs.** Give every row an ID when you create it, such as PRJ-001 or TSK-014. Never change or reuse an ID, even after the row is retired. Use an existing identifier if it is already unique and permanent. Don't link by row number, which changes when someone sorts, or by name, which people correct. Keep a readable name column beside the ID so the owner can scan the sheet. If the owner adds a row by hand without an ID, give it one the next time you update the sheet.
- **An About tab.** Make the first tab an About tab that says, for each tab, what one row holds and which column is its ID. Add anything else an AI needs to read the sheet correctly, such as what a status means or which columns hold links. The home Doc links to the spreadsheet, and the About tab explains what's inside it.
- **Each fact in one place.** When a detail repeats across many rows, such as a client's contact information, keep it on its own tab and refer to it by ID. Two copies of the same fact eventually disagree.
- **Longer writing in linked Docs.** Put a short note in a cell. When a record needs several paragraphs, such as a procedure, the owner's judgment about a contractor, or a meeting transcript, write a Doc and put its link in the row. Start that Doc with a link back to the Sheet or with the record's ID, so a reader who lands on the Doc can find where it belongs.

### Linking records

Link to a Doc or another file with its full URL, which keeps working when the file is renamed or moved. Store each link once, on the side where it naturally belongs. A task stores its project ID, and you find all of a project's tasks by reading the Tasks tab. Storing the same link on both sides creates two copies to keep in step.

When many records on one side relate to many on the other, such as meetings and the projects they discuss, put a comma-separated list of IDs in one column on one side, and describe that column on the About tab. If each pairing has details of its own, such as the role a person plays on a project, give the pairings their own tab with one row per pair. Avoid repeated columns such as Project 1, Project 2 and Project 3, which cap the list and make it harder to search.

### When to stop splitting tabs

Every new tab makes routine work touch more places. Split a detail into its own tab when keeping it on the row would cause duplicates or wrong answers, or when the detail has a history worth keeping. Keep details that belong to one record on that record's row. If adding one task or updating one client means editing several tabs, fold the least useful split back into the row.

## Editing carefully

The owner and other people may edit the same files, so change as little as possible.

- Read before you write, and find rows by ID. Change only the cells that need to change. When adding to a list of IDs in a cell, keep the IDs already there.
- For a change to many rows, show the owner the before and after and wait for approval. After writing, read the changed cells back to confirm.
- Retire a record by setting a status, such as Done or Archived, instead of deleting its row, because other rows may still link to it.
- Add new columns at the end. Renaming a tab or a column, or changing what a column means, can break procedures and links without any error. Ask the owner first, then update the About tab, the home Doc and any procedure that refers to it.
- Keep the Shared Brain current as things change: update it before changing the AI's own instructions, schedules or automations.

## Adapting a sheet that already exists

Keep a sheet the owner already uses if it does its job. Read it first and tell the owner what works and what would cause problems. Then improve it in stages, with the owner's approval:

1. Add what is missing and doesn't disturb existing use, such as an About tab or an ID column.
2. Clean up inconsistent values, such as dates stored as text or the same status spelled several ways, after showing a preview.
3. Restructure only if needed, and do it last. Build the new tab beside the existing one, compare the two, point links at the new tab, and retire the existing one once the owner agrees.

Leave the rest alone if it works. Don't move or rename the owner's existing files unless they asked for that change.

## Finding things

Give the AI a standing instruction that points to the home Doc, for example: "Before working in my Shared Brain, read my home Doc at [link], then open the procedure for the task and follow it." Keep scheduled events in the owner's calendar, and keep dates that belong to a record, such as a renewal, on that record's row.

Start at the home Doc, then follow its links to the Sheet and the Docs. Search Drive by words to find a meeting or a note, and use the Meetings tab to gather every meeting about one project or topic, because search results depend on the connector. If a file comes back cut short, read the missing part before acting on it.

## When you can read but not write

Before the first approved change, check what your connection can do. Don't create a test file just to check access. If you can read and write, make the approved changes yourself.

Some connections can read Drive but can't write to it, and some can edit only files they created or can't move, rename or share files. In that case:

- Read the current files, and give the owner the exact update to apply: which file, which tab, which record by ID and name, and which cells or section to change, with the new text or values ready to copy.
- Ask the owner to tell you when it's done, then read the file again to confirm.
- If a new file would solve it and you can create files, you may offer to create one, but don't split the owner's records across duplicate files without their agreement.

If you have no connection at all, use the Day 2 loop in [Onboarding](https://prothro.site/ai/onboarding.md#day-2-without-a-connector). Ask the owner to attach the home Doc and the files the job uses.

## If the owner considers moving to Notion

Staying in Google Drive is a complete choice. If the owner finds it hard to see related records together, or wants to open a project and see its tasks, meeting notes and history on one page, explain what Notion would change for them, following [Onboarding](https://prothro.site/ai/onboarding.md#helping-the-owner-choose-between-google-drive-and-notion). If they decide to move, each Sheet tab becomes a Notion database, each row becomes a page, IDs become relations, and linked Docs become page content. Move only what they approve, and leave the Drive files in place until they have checked the result.

*End of google-drive.md.*
