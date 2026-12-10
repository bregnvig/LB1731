# LB1731

## Use subagents for editing

The main session plans, briefs, checks results, commits and opens PRs. It does not read or edit the course files itself.

- Give edits to slides, labs, demos and skill docs to a subagent. That includes reading the files to prepare the edit.
- Do the same for work with a lot of output and a short conclusion: rendering and checking slide images, build and verify runs, browser checks, reviews, and "take the course as a student" runs.
- Brief the subagent with the paths, the goal, the exact changes and what is already ruled out. Ask for a short report back.
- Parallel subagents each own their own files.
- Don't redo a subagent's work in the main session. Check its claims instead.

Why: a course has dozens of slide and step files, and reading them in the main session fills its context before the work is done.
