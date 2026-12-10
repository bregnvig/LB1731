---
name: lifting-a-course
description: Use when creating, rewriting, reviewing, or improving a Lund&Bendsen Angular course — slides, labs, step-N solutions, or demos. Triggers: lift the course, improve the course, overhaul the course, new course, slides are not explicit, not intuitive, doesn't make sense in all places, students should use this on Monday, review the slides, too much text on slides, /lifting-a-course.
---

# Lifting a course

A lift makes every beat followable without the instructor filling gaps, and sends the student home with a named technique they will use on Monday. Voice, canvas, playground app, and step ladder stay those of the sibling courses.

Read [references/house.md](references/house.md) before editing files. Sample three sibling courses; those samples are the style contract. Where this skill and a sibling disagree, this skill wins.

Read [references/code.md](references/code.md) before touching lab, solution, demo or snippet code. Sibling courses lifted before it may not follow it; code.md wins.

## Checklist

Copy and track:

```
- [ ] House sampled (theory, exercise, notes, lab delta, demo README)
- [ ] Review panel run and merged (references/review-panel.md)
- [ ] Diagnosis posted (spine, fails, cuts, first rewrite)
- [ ] User said to apply, or they already asked for the lift
- [ ] Every warning reproduced, every number measured (measured log written)
- [ ] Slides lifted
- [ ] Labs/solutions lifted, code conventions applied (references/code.md)
- [ ] Demos lifted and cued from notes
- [ ] Stitched (slide ↔ lab ↔ demo ↔ measured log)
- [ ] Verified in player, lab, and demo
- [ ] Summary posted, nothing committed
```

## 0. Review panel

When the user asks for a review, and as input to the diagnosis of a lift, run the five-reviewer panel in [references/review-panel.md](references/review-panel.md): course instructor, course student, senior Angular developer, course critic, presentation expert. Each one is a subagent, spawned together. Merge their reports into one, check correctness findings yourself, post it, and stop. Change slides only after the user approves, and only the approved changes.

## 1. Diagnose first

Walk the deck in order as a student, then as the instructor with notes only. Score every slide, lab, and demo:

| Bar | Fail when |
|-----|-----------|
| **Sense** | "Why now?" has no answer. Orphan topic. Contradicts a sibling module. Lab adds work the slides never asked. |
| **Explicit** | Missing path, command, click, expected result, or warning. Notes restating the title. Snippet that does not compile or match the lab. A number nobody measured. |
| **Intuitive** | Wall of bullets. Two ideas. No code, screenshot, or demo. A table. Nothing to reveal. |
| **Monday** | Cannot name the technique they would use in their own app. |

Post this report **before any rewrite**:

```
# Lift diagnosis: <course>
## Spine
1. <Monday technique> — lab N, demo <path or none>, number <what gets measured>
## Fails
- <file> — <Sense|Explicit|Intuitive|Monday>: <what breaks>
## Cuts or hides
- <file>: <cut|hide> — <why>
## First rewrite
1. <highest-payoff change>
```

Stop after the report unless the user already asked to apply the lift.

## 2. Spine

**How a course runs.** The instructor presents theory, the groups leave the room to do the exercise, then come back for the debrief, then the next theory:

```
theory (instructor) → exercise N (groups, alone) → debrief (instructor) → theory → …
```

A group works through the exercise on one shared screen without the instructor. So:

- Theory before an exercise gives the group everything the exercise needs, including the fix they will write. No theory inside an exercise.
- The exercise slides are steps only, in the order the group works: getting started or "Not happy…", measure before ("write down your number"), each change, measure after, bonus. No click reveals. The notes of the last step say the group comes back to the room ("they come back after this").
- The debrief is presented after the exercise: what we measured, why, what it means. Answers live here, so nobody sees them before they measure. "In your app" homework goes here too.

`check-slides.py` enforces the run, the reveals, the "come back", the "Step X of Y" count in the notes and the order of results.


Three or four labs. Each lab is one Monday technique with one number that shows it worked. A slide stays only if it serves a lab, a live demo of that technique, or a 30-second "don't do this".

**Budget:** 35–50 slides (siblings run 40–57). Over budget means cut, not shrink the type.

**No hidden slides.** A slide is in the talk or deleted, file and `deck.json` entry both. Background or an expected question goes in the notes of the nearest slide, or nowhere. Lab code that only a deleted slide asked for goes too, with its numbers in MEASURED.md re-measured.

Every `.html` in `slides/` is listed in `deck.json`. No orphan files.

The wrap slide has three things and nothing else:

1. One line per technique: the technique (one name or API, no explanation) → this app's number, e.g. `runOutsideAngular` ~290 → 5 bars. Order them by how much they paid off **in this app**.
2. The Monday sentence in short form, one line of at most 12 words.
3. A question to the room as a fragment: "Which one would you try at work?"

How each number was measured, and the full Monday sentence, go in the notes.

## 3. Lift slides

**Every slide is one slide type.** The types, their blocks, positions, font sizes and word limits are in [references/slide-types.md](references/slide-types.md), and each has a template in `templates/`. Make a slide by copying its template and replacing the text; never invent a layout. A slide that fits no type is two slides. `python3 scripts/check-slides.py <course dir>` enforces the types and must print `0 problem(s)`.

Over the type's word limit: cut to the claim and move the explanation to the notes, or split the slide. Never shrink the text. The room reads the slide instead of listening when there is more.

**Theme changes respect the other courses.** Courses that are not lifted yet have no `data-template` and must render exactly as before. Scope every theme change to `section[data-template]`, and prove it: `bash scripts/compare-theme.sh <advanced> <slides on master> <slides with your change> <scratch dir>` must end with `0 of N slides differ`.

Text sizes and colours come from the type scale in slide-types.md: display, title, stat, body, accent, code. No inline sizes or colours, except the editor's inline orange, which is accent. Orange marks what the student types or has to remember from this slide: the API being taught, written the way they type it, and the exact names, values, paths and commands. Code mentioned in passing stays white `<code>`: types they don't write, names that already exist, error messages. UI labels are `<strong>`. There is no limit on how many. Nothing orange in a code block; it gets syntax colours only. Two more oranges: the ⚠️/ℹ️ marker, and the one phrase or number a punchline or result turns on.

**No tables.** No `<table>`, no `table` block, and no columns faked with spaces in a code block. A table makes the room read rows instead of listening. Use one of these instead:

- Categories or a list of items: short phrases, one per line, revealed one click at a time.
- Before → after: one line per number, e.g. `Detached <leaflet>` 10 → 0.
- Same vs different (zone.js vs zoneless): two short lists, what stays and what changes, or show it in the demo.
- Tool output (`ng build`, DevTools): only the line the slide talks about (`Initial total 1.77 MB`), or a cropped screenshot of the tool.

What a table would have added goes in the notes.

**Explicit:** the student-facing text has the path, the command, what they should see, and the warning. Put the warning on the slide, not only in notes: `<p><span style="color: rgb(255, 140, 0);">⚠️</span>&nbsp;what goes wrong and what you see</p>`, with the error code or symptom. A heads-up uses ℹ️ in the same markup. Never the word "trap", on the slide or in the notes.

**Intuitive:** reveal with `fragment` / `data-animate` when the point is a punchline. Cue the demo in notes: `Demo: /path`. Click X. You should see Y.

**Speaker notes** are for delivery only: what to click, the number to expect, what to say. No authoring history ("cut from the slide", "moved here", "so it fits"); that belongs in the commit message. Signals is the house shape:

```
short cue
blank line
talk script, including the demo click and the question to the room
```

**Snippets:** a slide snippet has the same tokens in the same order as the solution file. Allowed differences are line wraps and indentation to fit the block, and `// …` for omitted lines. Exercise code may leave the one expression the group writes as `...`, when a step on the same slide says `Replace the "..." with your own code.` Nothing renamed, nothing simplified. If the snippet must differ, change the solution.

**One step per exercise slide.** An exercise is a run of slides, one step each: getting started, measure before, each change, measure after, bonus. Title them `Exercise N - <step>` and name the files `exercise-N-<step>.html`. When a slide goes over its type's word limit or holds two steps, split it at the step boundary; never shrink the type. A step that still doesn't fit gets a `-2` slide with the same title. When a step comes or goes, every "Step X of Y" in the notes and the step count on getting started follow.

Check the render, not only the checker: a step on a code slide that wraps to three lines, or leaves one word alone on a line, gets shorter or splits into two steps. The file goes in the code's first-line comment, never in the step.

**Angular Foundation** works the same way with one difference: it is one course, so its app grows through every section. Lecture slides are in `foundation/courses/<section>/slides/`, the exercise slides are their own deck in `foundation/exercise-slides/<section>/slides/` (students get both decks, keep them separate), and lab N is `foundation/steps/step-N`, numbered across the whole course (exercise 4 starts at `step-4`). Render a section with `scripts/render-course.sh foundation/courses <section>` or `foundation/exercise-slides <section>`. What students get never changes: `afn test-zips` must pass, see `foundation/README.md`.

**Exercise slides:** follow `courses/signals/slides/exercise-*.html` and house.md. Commands a student types are on the slide. "Ask for help if you get stuck" is allowed; "see if you can figure it out" needs a warning or a hint next to it.

**Credit people.** A slide built on someone's idea, quote, or model names them on the slide (name, role, source). Notes carry the full citation (title, edition, publisher, year).

HTML contract: `slides/README.md`. Do not invent a new slide format.

## 4. Lift labs

Lab, solution and demo code follows [references/code.md](references/code.md), except what the course teaches the old way on purpose. Name that exception in the diagnosis.

`step-N` is exercise N. `step-(N+1)` is the solution and the start of exercise N+1 (`cli/stage-course.sh`). The diff between those two folders **is** the exercise: what the exercise slides ask, plus the bonus if the slides have one, and nothing else.

A bonus is allowed when its exercise slide labels it **Bonus**, exercise N+1 works without it, and its code is in the solution step.

The solution does exactly what the slides asked. Keep the playground-finder app. Do not turn a lab into a todo list or a greenfield rewrite.

**Seeded problems:** each lab seeds the problem its technique fixes. Before writing the slide, run step-N and see the problem with the tool the slide names (profiler, build output, heap snapshot, console). Then run step-(N+1) and see it gone. Both numbers go in the measured log.

**Specs in labs:** test names quote literal values, e.g. ``it(`shows 'No description' when …`)``. Each test has `// Arrange`, `// Act`, `// Assert` comments. Slide snippets keep both.

After a step change, run `adv verify` for that course from the main checkout. In a worktree, build the step with `npx ng build` instead: `adv verify` runs `npm install`, which replaces the worktree's `node_modules` symlink. Run `adv test-zips --bless` only when asked to ship zips.

## 5. Lift demos

A demo is a mini-app the instructor clicks during theory, not a second lab.

Each demo route gets a `demo/README.md` section with **Files**, **What it shows**, numbered **Demo flow** (click → see), **Talking point**. That file is not in `demo.zip`.

The matching theory slide's notes name the route, the start command if it is not `npm start`, and the first click. If the notes cannot say "click this, you should see that", the demo is unfinished.

Same look as the rest of `demo/`. Projector width 1280. Stay on the playground domain.

## 6. Measure and reproduce

Every number, count, size, or "you should see" on a slide, in notes, or in a demo README comes from a run, not from memory or docs.

- **Measured log.** `courses/<course>/MEASURED.md`, in the repo, not in the student zips: one line per number on a slide or in notes, with the step or route, the exact command or clicks, and the result. Commit it with the slides. A slide number without a line there is a fail. Never keep it only in a scratchpad: it gets cleaned up.
- **Run it the way the student runs it.** Same step folder, same command as the slide, a fresh tab. Headless Chromium with Playwright is fine for counts; the screenshot comes from the same run.
- **Reproduce every warning.** Make the mistake in the lab and watch the symptom the slide describes. If it does not reproduce in this app, cut the warning or find one that does.
- **Test a pattern the way a real app uses it.** A slide that recommends a pattern is tried with the value set from code or loaded from a server as well as typed, nested two levels, the same piece reused with different rules, and one source of truth.
- **Rule out the tool before blaming the app.** Known false positives:
  - DevTools retains nodes. `$0`, console-logged elements, and test-script element handles show up under "(Global handles) / DevTools console" in a heap snapshot. Clear the console and snapshot from a fresh tab before calling it a leak.
  - Dev server HMR loads `@defer` chunks eagerly. Serve with `--no-hmr` or a production build to see real lazy loading.
  - Dev builds run extra checks and ship bigger bundles. Bundle sizes come from `ng build` output.
  - Extensions and other tabs skew profiler and memory numbers. Use a clean profile.
- **One command form.** Pick one spelling per command (`npm start`, `npm run start:no-hmr`, `npx ng build`) and use it on every slide, note, and README line.

## 7. Stitch

Each Monday technique has a theory slide, a demo or a measured before/after, a lab, a solution, and a log line. Numbers, file names, and CLI commands on the slides match the lab and the log. `courses/README.md` matches the spine. `slides/deck.json` lists the course if it is new.

## 8. Verify

1. `python3 scripts/check-slides.py --all <course dir>` prints `0 problem(s)`. `adv slides`: walk the stack. Notes readable in presenter view. Every `deck.json` entry has a file and every file has an entry.
2. Run exercise 1 from `step-1` as a student. Diff each `step-N` → `step-(N+1)` against its exercise slides, and each slide snippet against the solution file.
3. Click every demo the notes mention, following the README and the start command in the notes.
4. Check every slide number against the measured log.
5. Read the wrap slide out loud. If it does not sound like something they will do at work, the spine is wrong: go back to step 2.

Bigger changes run as chunks. Each chunk agent owns its own files, never another chunk's. A fresh verifier per chunk gets the code and the goal, not the chunk agent's report. A final review covers the whole change.

## 9. Git

- The lift never commits, pushes, or updates a PR. When it is verified, post a short summary of what changed and wait for the user to say go.
- Work in a worktree under `.claude/worktrees/<branch>`. The main checkout stays on `master`.
- A targeted update applies findings to an existing course and changes only the slides that are wrong. Every other slide stays byte-identical: check with `git diff --stat`. Do it on a new branch, so the original branch stays as it is.
- No AI attribution: no `Co-Authored-By` or session trailers in commits, no "Generated with" line or session link in PR bodies.
- PR bodies start with `## Why`, then `## What`.

## Red flags — stop and diagnose

| Excuse | Reality |
|--------|---------|
| "I'll rewrite while I read" | Diagnosis first. The report is the work. |
| "Learning objectives / In this module you will" | Sibling courses do not talk like that. Clone them. |
| "More topics = stronger course" | Fewer techniques, each one they can take home. |
| "The lab compiles" | Compilation is not Monday. |
| "The docs say it's about 60% smaller" | Run it. The slide shows this app's number. |
| "Everyone knows this one" | Reproduce it here or cut it. |
| "It works in the demo" | Set the value from code, nest it, reuse it. |
| "The heap snapshot shows a leak" | Rule out DevTools retainers first. |
| "The snippet is close enough" | Same tokens as the solution, or change the solution. |
| "It's a small extra in the solution" | Not on the slide, not in the diff. |
| "Notes can stay thin, the instructor knows" | Notes are the instructor. Cue, blank line, talk script. |
| "I'll restyle the slides" | Canvas, orange, block HTML, playground screenshots. See house.md. |
| "It needs all this text to be explicit" | Explicit lives in the notes and the exercise slides. Each slide type has a word limit (references/slide-types.md). |
| "I'll apply the panel's findings right away" | Post the merged report and wait for approval. |
| "This slide needs its own layout" | Pick a type from slide-types.md, or split it into two slides that each fit one. |
| "This is clearer as a table" | Rows are read, not heard. One line per item, revealed by click. |
| "The demo is self-explanatory" | Cue it from the slide or it will not be shown. |
| "Small demo tweak" | Grep the notes and demo/README.md for what they promise the room. |
| "The slide shows constructor injection, so the lab keeps it" | Change the slide. Code follows references/code.md; the snippet follows the code. |
| "I'll drop `Eager` while I'm at it" | Without it the component is OnPush. Convert its state to signals first, then drop it, then click through. |
| "`subscribe` in the constructor is fine here" | Signal, `toSignal`, or `takeUntilDestroyed()`. Unless RxJS is the topic, and then the diagnosis says so. |
| "The sibling course does it this way" | Lifted before references/code.md existed. code.md wins. |
| "I'll tidy the formatting in the solution" | Apply it to every step, or the step diff stops being the exercise. |
| "I'll commit so it's safe" | The user commits. Summarize and wait. |

**Violating the letter of the house style is violating the spirit of the lift.**
