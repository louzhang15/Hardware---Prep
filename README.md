# Hardware technicals

Study material for hardware engineering internship interviews: mechanical and product design, manufacturing design, process, equipment, controls, robotics, and hardware and electrical roles.

## What is here

| Folder | What it is |
| --- | --- |
| `theory-lab/` | 11 topics, each with theory notes, key equations, a live simulator and a 3-question quiz |
| `question-bank/` | 460 practice questions with worked answers, filterable by role, topic, company, source and difficulty, plus a flashcard practice mode |
| `index.html` | Landing page that links to both |

## How to open it

Both sites are plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Progress and notes are saved in the browser's local storage.

## Adding questions

Questions live in `question-bank/questions.js`, one per line:

```js
Q("topic", difficulty, "company,company", "source", "Question text", "Answer text");
```

- `topic`: beams, statics, materials, thermal, tolerances, manufacturing, quality, equipment, controls, circuits, robotics, design or behavioral
- `difficulty`: 1 (easy), 2 (medium) or 3 (hard)
- `source`: fyi (Hardware FYI), gd (Glassdoor), bl (Blind), sn (Snubber), cp (CleverPrep), ti (TechInterview.org), yt (YouTube walkthroughs), req (added by request) or core (fundamentals)

## Sources and accuracy

Questions tagged with a source were listed or reported on that site, and some are reworded. Company tags come from those sites. Every answer was written for this bank as a study aid, so check anything important against a textbook. Material, cost and process numbers are typical rounded values.

## Credits

Colors come from [Radix Colors](https://github.com/radix-ui/colors) (MIT License, Copyright 2021-2022 Modulz). Type is Inter.
Company marks for Apple, Tesla, Google, Meta, Amazon, Microsoft, NVIDIA, SpaceX, Intel, AMD and Qualcomm come from [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0). The marks are trademarks of their owners and are used only to label questions.
Marks for Figure, Anduril, Boston Dynamics, Rivian, Waymo and Applied Materials come from Wikimedia Commons, as do the wordmark initials used for Lucid Motors, Zoox and Blue Origin, and the Apptronik mark comes from apptronik.com.

## Accounts (optional)

`cloud.js` lets people sign in with an email and password and saves their progress to their own account, so it loads on any device. It uses Firebase Authentication and one Firestore document per person at `progress/{uid}`. It stays off until `config.js` holds a Firebase project's `apiKey` and `projectId`. Without it, progress stays in each browser.

Firestore rules that keep each person's data private:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /progress/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
