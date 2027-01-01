# Fasheng 发生 · Echo Lab

**Can you hear how close a wall is?** Put on stereo headphones and compare two simulated echoes. A first round takes about three minutes.

[Try the studies](https://fasheng-echo.soyoan14.workers.dev/lab/en) · [中文实验大厅](https://fasheng-echo.soyoan14.workers.dev/lab) · [中文说明](README.zh.md) · [Support the project](SUPPORT.md) · [YouTube](https://www.youtube.com/@FashengLab)

## Where I got stuck

In a virtual room I learned to associate a shorter echo delay with a closer wall. I could hear a wall on each side, yet when one echo changed I struggled to judge the other. Does separating the sounds help? What if I can choose which side to probe?

Echo Lab is an independent project exploring how people learn spatial cues. The longer-term question is whether an unfamiliar signal could become intuitive enough to inform a future brain–computer interface. These browser studies use simulated delays. They do not read brain activity, measure physical distance, diagnose hearing or establish that a new sense has formed.

| Study | Task | Time |
| --- | --- | --- |
| 01 · Distance | Compare one wall with two | 16 trials · 3 min |
| 02 · Focus | Judge one side while the other changes | 40 trials · 6–10 min |
| 03 · Active listening | Try pitch, timbre, alternating echoes and control over which side to probe | 40 trials · 8–12 min |

Participation is voluntary and limited to adults aged 18+. Start at low volume in a quiet place. Stop if uncomfortable. You may leave at any time and review answers before deciding whether to submit. Please submit each study only once. Read the data notice on the study page. Never post answer sheets or submission IDs in Issues.

## Help fund the next experiment

We are seeking small grants, equipment loans and technical collaborators. The next milestone is a reproducible comparison of passive listening and active probing. [See what support would pay for and how to get in touch](SUPPORT.md).

## Run locally

Use Node.js 24. No package installation or cloud account is required. Run from the repository root.

~~~sh
node build.mjs
node preview.mjs
~~~

Open http://127.0.0.1:8787/lab/en or http://127.0.0.1:8787/lab for Chinese. The colored banner identifies the local preview. It uses in-memory SQLite in place of the hosted database. Stopping the server clears answer rows. Your browser can retain progress flags. Local submissions do not contribute to the live studies.

~~~sh
node checklab.mjs
node qa.mjs
node qa2.mjs
node qa3.mjs
node smoke.mjs
~~~

Run the build first. The checks cover both languages, synthetic responses, validation and preview routes. They do not test human perception.

## Source map

- index.html and second.html contain the first two Web Audio tasks. build3.mjs derives the third task and its test.
- lab.html and platform.mjs assemble the bilingual catalog and pages.
- combined.mjs contains the submission handlers. The build emits dist/server/index.js for a Worker with a D1 binding named DB. The preview only listens on loopback.
- The public tree excludes production configuration and participant records. Hosted submissions include a random identifier, trial details, device category, repeat flag, calibration errors, playback and timing data and submission time. Study 3 also records probe counts by side.

For bug reports, include the browser, study number, expected behavior and a minimal reproduction using synthetic inputs.
