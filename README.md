# Testroom • JEE Main practice

## Start immediately

Open index.html in a modern browser with all the extracted files in one folder. Use the Vercel address for your regular practice so storage has a consistent origin. No package installation, API key, build command or database is required.

## Deploy using GitHub and Vercel

1. Extract the ZIP. Open the folder containing index.html.
2. Sign in at https://github.com/new and create an empty repository. A private repository is a good default for your source.
3. Choose **uploading an existing file** (or **Add file → Upload files**). Drag in the extracted contents. Commit the files. Check that index.html, app.js, style.css, jan23.js and more-papers.js are at the repository root.
4. Open https://vercel.com/new, connect your GitHub account and import the repository. Grant access to this repository if prompted.
5. Select **Other** for Framework Preset. Keep Root Directory at the repository root. Leave the build command empty and output directory at its default. No environment variables are needed. Click **Deploy**.
6. Open the production URL and bookmark it. Confirm the January paper shows 75 questions, 180 minutes and 300 marks.
7. Future commits on your production branch update that same project if Git integration is enabled. Use the same production domain to see your previous results.

The public visibility of a deployment is separate from the GitHub repository's visibility. This is personal practice software. Keep access restricted if you do not have permission to redistribute the paper. Anyone with access to the page can inspect the client-side answer key.

## Sitting the exam

- Click Start exam, review instructions, then Begin exam. Use the subject tabs and question palette. On smaller screens choose Grid. The palette counts the current subject.
- Choose one option or use the numerical keypad. Save & Next records it and removes the flag. Mark for Review & Next saves the current response, if any, and flags the question. Saved flagged answers count. Clear Response removes a saved response immediately. Navigation without saving discards the edit.
- The timer counts elapsed wall time, including time away from the tab. Pause hides the paper and freezes both clocks. Use Pause before leaving for a break. Resume on the same device/browser and address. The app restores the last draft after a reload. A closed tab cannot run code, so a timed-out attempt is finalised when you next resume it.
- Use one tab per paper. On the final question Save & Next opens the submission summary. Confirm to grade. At zero, only saved answers count.
- Results can be reopened from Attempt history. Filter by subject or status, then expand a question. Times accumulate across visits to the question, including time in the instructions and paper overview. The default slow threshold is 144 seconds and can be changed.
- The chart uses net subject marks. If a subject goes negative, slices use positive marks before penalties, with signed totals shown alongside. Dropped items receive full marks but are excluded from accuracy and revision priorities. Focus topics are ranked by wrong answers (5), skips (2), and slow correct answers (1) per question. Use this as a revision queue.
- Completed attempts are stored locally in this browser on this origin. Export backup downloads a JSON file of completed attempts. To transfer them, visit the same version of the site and use Restore backup. Existing attempt IDs are skipped. Backup files do not include unfinished drafts, question content or the website. Clearing browser data or using private mode can remove results. Avoid changing IDs or question order after an attempt.

## Add another paper with one GitHub edit

Open **more-papers.js** in GitHub and click the pencil. Paste a complete paper block at the bottom, after existing blocks. Commit. No changes are required to app.js or the original paper. A raw PDF needs conversion to the format below. If you receive a standalone full paper JS file, you may instead upload that file and reference it from index.html with a script tag before app.js.

### Prompt to use with your next PDF

Attach your new question paper and its solutions, and supply this prompt with this README.

> Convert the attached full JEE Main paper to a JavaScript file for Testroom using the schema below. Output exactly one window.papers.push({...}); block. Use a unique ID based on the date and shift. Keep all 75 questions in their original order. Each subject has 20 MCQs and 5 numerical questions. Use the exact subject names Mathematics, Physics and Chemistry. Preserve diagrams as embedded WebP or PNG data URLs and make each question self-contained. Check every answer against the final key by question ID and option content where possible. Add precise chapter and concept labels and at least three fully worked steps to each solution. Include dropped items and accepted alternatives. Avoid executable logic, HTML and external URLs. Check for cropped units, mismatched solutions, invalid JS and missing options. Never include answer clues in the question. Return a file ready to append to more-papers.js.

### Working format example

The following two-question example is for testing. The app shows any positive number of questions. For a full paper use 180 minutes and 75 objects. Group by subject, with MCQs followed by numerical questions.

```js
window.papers.push({
  id: "demo-example-1",
  title: "Example paper",
  subtitle: "Mini practice",
  minutes: 5,
  questions: [
    {
      subject: "Mathematics",
      text: "If 2x + 3 = 11, find x.",
      options: ["2", "3", "4", "5"],
      answer: ["C"],
      chapter: "Linear equations",
      concept: "Isolating a variable",
      steps: ["Subtract 3 from both sides.", "2x = 8.", "Divide by 2 to get x = 4."]
    },
    {
      subject: "Physics",
      text: "A body starts at rest with constant acceleration 3 m/s². Find its speed in m/s after 4 s.",
      options: [],
      answer: ["12"],
      chapter: "Kinematics",
      concept: "Constant acceleration",
      steps: ["Use v = u + at.", "Set u = 0.", "v = 0 + 3 × 4 = 12 m/s."]
    }
  ]
});
```

- Use four options for MCQs or an empty array for numerical questions. Use strings in answer arrays. Multiple accepted options use ["A","B","D"] with only one selection allowed. Dropped MCQs use dropped: true and answer: [].
- A tilde inserts a line break. Use [a;b] for a stacked fraction, ^{n} for an exponent and _{n} for a subscript. Unicode symbols also work. Nested fraction notation is unsupported.
- Put {pic} in text with an image field containing a data:image/webp;base64,... or data:image/png;base64,... string. For diagram options, use four nonempty labels and optionImages with four data URLs. Use {table} and a two-dimensional table array, or {matrix} with a three-column matrix array.
- Use trusted code only. JavaScript syntax errors can prevent an entire additional paper file from loading. The January file remains separate. Keep a backup before editing.

## January edition and checks

This independent English practice edition follows the supplied eSaral 23 January 2026 Shift 2 PDF order. Wording has been condensed and diagram questions retain original visuals where needed. The explanations are newly written. For this numbering, Q26 and Q32 were dropped, and Q38 accepts A, B or D. Q75 uses 200 cm³, resolving a printing error. Q28 uses the uniform-speed interpretation, Q44 uses the stated internal energy, and Q65 uses the nearest listed percentage. This is a practice score.

- [NTA final key, Session 1, page 6](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/02/20260216459398513.pdf)
- [Question IDs and cross-check of Q75](https://image-static.collegedunia.com/public/questions/jee-main/2026/1792410736_JEE-Main-2026-Paper-1-B-E-B-Tech-Jan-23-Shift-2-Official-Question-Paper-PDF.pdf)
- [Vercel static build settings](https://vercel.com/docs/builds/configure-a-build)

Optional developer test: from this folder with Node.js 20 or newer, run `node check.cjs`. This is a script-level regression test with a simulated document, clock and storage. It is not a visual browser test. It targets the included January pack and does not execute additional paper scripts. It is not required to deploy.
