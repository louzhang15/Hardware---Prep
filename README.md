# Hardware technicals

Study material for hardware engineering internship interviews: mechanical and product design, manufacturing design, process, equipment, controls, robotics, and hardware and electrical roles.

## What is here

| Folder | What it is |
| --- | --- |
| `theory-lab/` | 11 topics, each with theory notes, key equations, a live simulator and a 3-question quiz |
| `question-bank/` | 460 questions with worked answers, filterable by company, field, role, topic, source and difficulty. Each problem opens on its own page with guided answer steps, a sketch pad, a hint with the key relations, and a solution with points to tick off. 132 problems have a diagram, and each solution can open the live simulator for its topic |
| `index.html` | Landing page that links to both |

## How to open it

Both sites are plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Progress and notes are saved in the browser's local storage.

## Mock interview

The question bank has a mock interview at `question-bank/#mock`. Pick a company, a focus and a length of 15, 30 or 45 minutes. The round asks one question at a time against a clock, with a whiteboard, two hints and follow-up questions, and the solutions stay hidden until the debrief. The debrief shows each solution next to your notes and sketch, what an interviewer listens for, and a self-score for approach, correctness and communication. The round follows a general intern format and does not copy one company's process. Voice recording is optional and stays in the open tab.

Filters live in the address, so a filtered view can be shared. For example `question-bank/?co=tesla&field=m` opens the mechanical Tesla questions, and `question-bank/#p/12` opens problem 12.

## Adding questions

Questions live in `question-bank/questions.js`, one per line:

```js
Q("topic", difficulty, "company,company", "source", "Question text", "Answer text");
```

- `topic`: beams, statics, materials, thermal, tolerances, manufacturing, quality, equipment, controls, circuits, robotics, design or behavioral
- `difficulty`: 1 (easy), 2 (medium) or 3 (hard)
- `source`: fyi (Hardware FYI), gd (Glassdoor), bl (Blind), sn (Snubber), cp (CleverPrep), ti (TechInterview.org), yt (YouTube walkthroughs), req (added by request) or core (fundamentals)

Diagrams and hints live in `question-bank/figures.js`. Each diagram is matched to a problem by a hash of the question text, so rewording a question drops its diagram until the file is rebuilt. To rebuild it, edit `tools/figsrc.js` (diagrams and their problem numbers) or `tools/eqsrc.js` (hints), then run `node tools/mkfigs.js`.

## Sources and accuracy

Questions tagged with a source were listed or reported on that site, and some are reworded. Company tags come from those sites. Every answer was written for this bank as a study aid, so check anything important against a textbook. Material, cost and process numbers are typical rounded values.

## Credits

Interface rules were checked against these open guides: [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) by Vercel, [UI Skills](https://github.com/ibelick/ui-skills) by ibelick, [frontend-design](https://github.com/anthropics/skills) by Anthropic, [Impeccable](https://github.com/pbakaus/impeccable) by Paul Bakaus and [design-skills](https://github.com/ihlamury/design-skills). No code from them is included.

Colors come from [Radix Colors](https://github.com/radix-ui/colors) (MIT License, Copyright 2021-2022 Modulz). Type is Inter.
Company marks for Apple, Tesla, Google, Meta, Amazon, Microsoft, NVIDIA, SpaceX, Intel, AMD and Qualcomm come from [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0). The marks are trademarks of their owners and are used only to label questions.
Marks for Figure, Anduril, Boston Dynamics, Rivian, Waymo and Applied Materials come from Wikimedia Commons, as do the wordmark initials used for Lucid Motors, Zoox and Blue Origin, and the Apptronik mark comes from apptronik.com.
