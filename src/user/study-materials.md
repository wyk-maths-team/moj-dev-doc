---
title: Study Materials
icon: graduation-cap
order: 9
description: Courses, homework deposits, resources, skill maps, and generated papers — where to study between problem sets.
---

# Study Materials

The **Study Materials** group in the sidebar leads to structured learning material that complements the problem bank: courses, homework assignments, notes and PDFs, skill maps, and generated papers.

## Course (`/course`)

- Requires sign-in.
- The course index lists learning tracks and their lessons; each lesson shows whether you have completed it.
- Open a lesson to read it. Some lessons are marked as **book** format and use a continuous book reader with a cover, chapter navigation, and numbered inline exercises.
- Course progress is stored per account and shown in the lesson list.
- Lessons can reference problems from the problem bank; solving those problems updates your normal solve record.

## Homework (`/homework`)

Homework is an assignment of a set of problems with a due time and a token deposit. It appears in the Homework page only for students assigned to it.

### Deposit rules

| Outcome | What happens to the deposit |
|---|---|
| Complete **all** listed problems before the due time | The administrator's pre-paid deposit is credited to your `global` balance |
| Press **Waive** before the due time | You pay the deposit yourself; the tokens are destroyed (they are not paid to anyone) |
| Due time passes while still pending | Treated as waived automatically |

- Assignments show a progress bar, the remaining problem IDs, and a countdown (hours or days left).
- A pending **must-do** assignment blocks submissions to problems outside that assignment until you complete or waive it. The Homework page shows a banner when this applies.
- Some assignments carry a token reward multiplier for solving their problems while active (capped at 10×); the assignment details show any such bonus.
- Completing or waiving an assignment is recorded in your token history and the assignment list updates immediately.

## Notes & Resources (`/resources`)

- Browses the `wyk-math-team/resources` GitHub repository directly: folders first, then files sorted by name, with breadcrumb navigation.
- Files open through the jsDelivr CDN, so large notes and PDFs load without going through the app server.
- Supported previews/icons include PDF, images, archives, Word, Excel, PowerPoint, and plain text files.
- PDF resources include contributions from Mr Patrick Chung and publicly available materials; see [Credits](https://moj.wyk.edu.hk/credits).

## My Skills (`/skills`)

- **My Skills** shows a knowledge map built from the skills taxonomy and your submissions.
- Node colours: **green** = you have solved a problem with that skill; **red** = you have tried problems with that skill but never got one right; **untouched** = no activity yet.
- Stats at the top summarise how many skills you have used.
- Use the search box to highlight matching skills.
- Click a node to see its English description, parent topic, how many problems use it, and a recommended problem (`Try this one`).
- The separate **Skill Graph** (`/skills-graph`) shows how the taxonomy connects: scroll to zoom, drag to pan, and click nodes for details.

## Generated Papers (`/genpapers`)

- Lists generated exam-style papers available to students.
- Each download costs **100,000 tokens**. The page shows the current cost confirmation button, question count, creation date, and download count.
- Administrators can generate papers, regenerate answers or marking schemes, edit papers, and delete them from the same page with admin controls.
- Paper generation uses the AI model chain and may take time; generated papers are stored under `genpapers`.

## Suggested study loop

1. Work through a **Course** lesson for a topic.
2. Open **My Skills** and find a red or untouched skill to target.
3. Solve related problems in **Problems**; check **Achievements & Progress** to see rating and skill growth.
4. Finish any **Homework** assignments before their due time to reclaim deposits.
5. Use **Resources** for notes and past-paper practice, and **Generated Papers** for full-length practice when the cost is worth it.

## FAQ

| Question | Answer |
|---|---|
| Why can I not open some study pages? | Most study pages require sign-in. |
| Can I retry a waived assignment? | No; waiving is final for that assignment. Complete remaining must-do work before the due time. |
| Why is a download button charging tokens? | Generated papers cost 100,000 tokens per download, shown on the page. |
| The resources list fails to load | The page reads the public GitHub repository through GitHub's API; a network or API rate-limit problem can temporarily break the list. |

Related: [Problems & Submission](/user/problems.html), [Tokens](/user/tokens.html), [Achievements & Progress](/user/progress.html).
