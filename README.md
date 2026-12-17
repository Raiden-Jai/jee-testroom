# JEE_Testroom • January 2026

Nine full JEE Main Paper 1 practice sets, 675 questions. Dark mode starts automatically. Use the sun or moon to switch. The two main steps are uploading the site and connecting Supabase for sign-in. Guest practice works without an account.

## Update an existing site

1. On your old site, export a backup of finished attempts. Keep the same Vercel production URL so the browser can find earlier results. Finish any open exam first.
2. Extract the ZIP. Keep all files together. For account access, complete the database steps below and edit config.js before you upload. You can also do this later in GitHub.
3. In **JEE_Testroom** on GitHub, go to the folder containing the old index.html. Use **Add file → Upload files**. Drag in the extracted files themselves, including all eight scans files. If you previously added your own papers to more-papers.js, keep that existing file and omit the new empty example file. Keep any extra script tags you added to index.html.
4. Commit to your production branch. The linked Vercel project should redeploy. Open the usual production URL and refresh. You should see 9 papers and 675 questions, plus any sets you added. If you see the original screen, check your production branch, file location and deployment status.
5. To use a different device, sign in and wait for **Synced**. If you have old results, use **Account → Copy guest results to account** once on the original browser or **Restore backup** while signed in. Original guest results stay on the browser. Use a personal device.

## Enable sign-in and cross-device history

1. Sign in at [Supabase](https://supabase.com/dashboard) and create a project. Store the database password privately. The website never needs it.
2. Go to **SQL Editor → New query**. Copy all of setup.sql into the editor and run once. It creates testroom_attempts with row-level security. Signed-in users can select and insert their own records. No guest access is granted to the table.
3. In **Authentication → Providers** or **Sign In / Providers**, enable Email sign-up and password sign-in. Keep email confirmation enabled. Under **Authentication → URL Configuration**, put your production site address in Site URL and its exact root URL including the final slash in Redirect URLs, for example https://your-project.vercel.app/. If using /index.html explicitly, also allow the full address ending in /index.html. Save.
4. Use **Connect** for the Project URL and **Settings → API Keys** for the publishable key. Edit the two empty strings in config.js, leaving the quotes in place. The URL should look like https://your-project-ref.supabase.co and the key must begin with sb_publishable_. Never use a database password, secret key or service_role key. This file is public. Leave google set to false unless you do the optional step.
5. Upload or commit the files. Use the deployed HTTPS address. Select **Sign in → Create account**, enter your email and a password with at least 8 characters, then confirm the email if requested. Use the same account on other devices. Supabase's built-in email service has delivery and rate limits. If confirmation or password recovery mail fails, check the auth logs and configure [custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp).
6. Test the connection. Submit an attempt, return to Papers and wait for **Synced**. Open a different browser, sign in, then check History. If the sync indicator shows failure, keep this browser data, export a backup and verify the URL, project key and SQL setup. Retry in Account. Scores are computed on the device. Only completed attempts sync. Paused papers, theme and time preferences stay on each device. Each reattempt creates a separate entry.
7. Optional Google login needs a Google OAuth web client. Follow the [Supabase Google setup](https://supabase.com/docs/guides/auth/social-login/auth-google), using the callback URL shown by Supabase. Save the client ID and secret **only in the Supabase dashboard**. Enable Google there, set google to true in config.js and commit.

[Email authentication](https://supabase.com/docs/guides/auth/passwords) · [Redirect settings](https://supabase.com/docs/guides/auth/redirect-urls) · [Public keys](https://supabase.com/docs/guides/api/api-keys)

## New project instead

Create a repository named JEE_Testroom at [GitHub](https://github.com/new). Upload the extracted files at the top level. At [Vercel](https://vercel.com/new) import the repository. Choose **Other** and leave the build command empty and output at its default. Deploy. Use the resulting URL in the sign-in steps above. If Vercel requests a lowercase project slug, use jee-testroom. The GitHub repository can keep its original name.

## How to use Revision

- **Errors** lists incorrect answers. **Mistaken concepts** counts those errors by concept across attempts. Open a concept to see the related rule and affected attempts. Use Review to jump straight to the question, response, key and working.
- **Formulas** has 86 searchable topic cards for these papers, including factual rules where there is no equation. It is a focused reference, not a complete JEE syllabus textbook.
- **Slow**, **Skipped** and **Flagged** each provide a separate practice queue. Revision counts include repeated attempts. A slow or skipped question need not indicate a conceptual error.

## Paper notes

21 January Shift 1 is excluded. The included shifts are 21 January Shift 2 and both shifts of 22, 23, 24 and 28 January. The eight new sets display question and solution extracts from the supplied eSaral PDFs. The image files load one shift at a time. Some printed lines are clipped at the right margin in the PDFs, particularly on 28 January. Reading notes restore some missing details. Some worked solutions are brief. There are added explanations where the source had only an answer. Use the papers for practice. The source material and individual keys have not all been independently verified.

- 24 January Shift 2 Q64 restores MCQ choices for the liquid-mixture problem. 28 January Shift 2 Q67 reconstructs the missing magnetic-moment question. The extra unrelated question after Q75 was omitted. Q72 uses 235.3 mV.
- Dropped items in this numbering receive +4 even when blank. These are 22 S1 Q29, 22 S2 Q5, Q40 and Q44, 23 S1 Q37, 23 S2 Q26 and Q32, 24 S2 Q50 and 28 S1 Q25. Printed provisional solutions for these questions do not affect scoring.
- Alternatives include 23 S1 Q72 (3 or 6), 23 S2 Q38 (A, B or D), 24 S1 Q67 (A or B), 24 S2 Q14 (any one selected option). The in-app accepted answer takes precedence over a single answer in a scan. Paper order and option labels may differ across publishers.
- The app is for self-practice. Answer keys and paper files are accessible to visitors. Sign-in protects database rows only. The site keeps a browser cache for each account after signing out. Anyone with access to the device may be able to inspect those records. Avoid shared devices. Keep the deployed site private if you do not have redistribution rights.


## Sitting the exam

- Click Start exam, review instructions, then Begin exam. Use the subject tabs and question palette. On smaller screens choose Grid. The palette counts the current subject.
- Choose one option or use the numerical keypad. Save & Next records it and removes the flag. Mark for Review & Next saves the current response, if any, and flags the question. Saved flagged answers count. Clear Response removes a saved response immediately. Navigation without saving discards the edit.
- The timer counts elapsed wall time, including time away from the tab. Pause hides the paper and freezes both clocks. Use Pause before leaving for a break. Resume on the same device/browser and address. The app restores the last draft after a reload. A closed tab cannot run code, so a timed-out attempt is finalised when you next resume it.
- Use one tab per paper. On the final question Save & Next opens the submission summary. Confirm to grade. At zero, only saved answers count.
- Results can be reopened from Attempt history. Filter by subject or status, then expand a question. Times accumulate across visits to the question, including time in the instructions and paper overview. The default slow threshold is 144 seconds and can be changed.
- The chart uses net subject marks. If a subject goes negative, slices use positive marks before penalties, with signed totals shown alongside. Dropped items receive full marks but are excluded from accuracy and revision priorities. Focus topics are ranked by wrong answers (5), skips (2), and slow correct answers (1) per question. Use this as a revision queue.
- Completed attempts are cached locally and sync to Supabase when signed in. Export backup downloads a JSON file of completed attempts. To transfer them, visit the same version of the site and use Restore backup. Existing attempt IDs are skipped. Backup files do not include unfinished drafts, question content or the website. Clearing browser data or using private mode can remove results. Avoid changing IDs or question order after an attempt.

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

## Original January 23 edition and checks

This independent English practice edition follows the supplied eSaral 23 January 2026 Shift 2 PDF order. Wording has been condensed and diagram questions retain original visuals where needed. The explanations are newly written. For this numbering, Q26 and Q32 were dropped, and Q38 accepts A, B or D. Q75 uses 200 cm³, resolving a printing error. Q28 uses the uniform-speed interpretation, Q44 uses the stated internal energy, and Q65 uses the nearest listed percentage. This is a practice score.

- [NTA final key, Session 1, page 6](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/02/20260216459398513.pdf)
- [Question IDs and cross-check of Q75](https://image-static.collegedunia.com/public/questions/jee-main/2026/1792410736_JEE-Main-2026-Paper-1-B-E-B-Tech-Jan-23-Shift-2-Official-Question-Paper-PDF.pdf)
- [Vercel static build settings](https://vercel.com/docs/builds/configure-a-build)

Optional developer test: from this folder with Node.js 20 or newer, run `node check.cjs`. This is a script-level regression test with a simulated document, clock and storage. It is not a visual browser test. It runs all nine included papers and uses a simulated database for account isolation and syncing. It excludes custom papers. It is not required to deploy.
