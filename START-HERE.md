# JEE_Testroom v3 · PDF upload update

This is an update for your **existing** JEE_Testroom GitHub repository. The original nine papers and your configured `config.js` must stay in place. The update does not change your live site until you install it.

## Install once

1. Extract the ZIP on your computer. Leave the **api** folder intact. If you have an exam open, finish or pause it. History → Export backup gives you a copy of completed results.
2. Open [your Supabase SQL Editor](https://supabase.com/dashboard/project/hstenkghcqpvmnaitsvq/sql/new). On your computer, right-click **uploads.sql**, open it in Notepad and use Ctrl+A, Ctrl+C. Paste into a new query in the same project you used before. Click **Run**. Success with no rows is expected. This adds private paper storage, expiring links and an optional AI counter. The script replaces only its own policies and trigger if re-run. It leaves your users and original attempts table alone. Do not rerun the old setup script.
3. Open your existing **JEE_Testroom** repository in GitHub. Go to the screen listing the original index.html, config.js, jan23.js and other files. Choose **Add file → Upload files**. Drag **all the extracted contents together**, including the **api folder**. Do not drag the outer ZIP or an enclosing folder. Keep the original files that are absent from this update. Confirm you see `index.html` at the top level and `api/assist.mjs` inside api. Uploading assist.mjs at the top level will break optional AI.
4. Commit directly to main. Suggested message **Add PDF uploads and delayed grading**. Wait for the linked Vercel deployment to show **Ready**. Open [your site](https://jeetestroom.vercel.app/) and press Ctrl+Shift+R. You should see **Upload PDF** next to All papers. No npm install, API key or new Supabase project is needed for reading PDFs or using OCR.
5. Sign in, generate one paper and check its card for **Private cloud**. Sign in on another device to confirm it appears. If the card says **This device**, keep that browser data. Check that the SQL ran in the correct project and that you are online. Use **Save to cloud** on the card while signed in. The card's label describes the paper itself. The separate Synced indicator covers submitted results.

## Attempt a PDF without seeing its answers

1. **Papers → Upload PDF**. Choose the question PDF. Leave Answer key PDF empty if you only have the questions. If the PDF includes solutions, the reader looks for answer markers and separates the working. A second key file is optional.
2. Choose the subject order when you know it. The 25/25/25 presets assume continuous numbering 1 through 75. Auto uses subject headings or the Maths, Physics, Chemistry order for recognised eSaral papers. Use the single-subject menu for chapter tests.
3. Press **Read paper**. Regular PDF text is read locally. Pages with little extractable text use local English neural OCR. If a scan has a misleading text layer, choose **Force OCR**. OCR may take minutes. Use a recent desktop Chrome or Edge browser for large papers. The scanner reads the original printed images so math, graphs and chemical drawings can stay intact.
4. In **Check your paper**, verify the count, subject, marks, response type, diagrams and options. Green means a key was found, not that it is correct. Amber means you should review that question. The active question is blue. Answers are hidden unless you select **Show / edit answers**. Inspect the crops for leaked answers or headers. If you need a completely blind mock, have your tutor check the crops and share a prepared paper.
5. **Select crop** lets you drag a new rectangle around a question on one PDF page. Use **Add question after this**, **Move up**, **Move down** and **Remove** to correct the ordering. For text-only replacements, type the question and all four labelled choices yourself. Choose **Topic** to correct or add formula tags. Auto-tagging is a keyword estimate.
6. Tick the review box. Choose **Generate test**, then **Start exam** on the new card. Imported papers use the same timer, pause, review palette, history and reattempts as the original papers. Tests are private by default. Guest papers and unfinished attempts remain in that browser. Guest custom papers do not automatically transfer to accounts. Export a guest paper and import it after signing in before taking a new attempt.
7. If any keys are missing, the report displays **Awaiting key** and saves your responses and time. It will not invent a score. Use **Add answer key** in the report or **Edit key** on the card after submitting. Upload a key PDF or paste numbered answers, click **Match answers**, review, tick the box, then select **Save key & rescore**. All your attempts on that paper are regraded in History. The underlying saved responses remain intact. Keys are private to each saved copy.

### Answer formats

Paste one answer per line using the final test order. For example, if Q1 is an MCQ and Q2 a numerical response,

    1. B
    2. 42
    3. D

For an individual question use A–D, a signed integer, comma-separated acceptable alternatives such as A,C for an MCQ, or DROP for full credit. Enter alternatives in the individual editor. For a separate PDF use simple numbered pairs or aligned question and answer rows. IDs from a different paper order must first be matched to the printed questions. Do not treat NTA option IDs as option positions.

### Sharing

On a cloud paper use **Share → Create link**. Anyone signed into this Testroom with the link can preview and copy the current questions, key and solutions for seven days. Copying excludes account details, student responses and scores. Creating a fresh link replaces the old one. Revoke link blocks new imports. Existing copies remain independent. After email verification, reopen the original link if necessary. **Export paper** creates a portable JSON copy including answers and solutions, which can be opened under Upload PDF. Only share papers you have permission to distribute. For formal assessments, this self-practice app does not provide proctoring or secure exam keys.

## Optional AI answer suggestions

**Skip this section for the free reader.** The on-device OCR requires no AI account. The optional solver is separate and can incur OpenAI API charges. ChatGPT Plus does not supply an API key. This update does not activate billing. Only enable it if you want to pay for requests from specific approved accounts.

1. In [Vercel](https://vercel.com/dashboard) select your existing project → Settings → Environment Variables. Add the following three values for Production only, and redeploy. Keep secrets exclusively in the server environment.
   - **OPENAI_API_KEY** — a private API key for your own OpenAI API project. Set an appropriate spending policy and monitor usage. Never add it to config.js, GitHub or a chat.
   - **TESTROOM_PUBLISHABLE_KEY** — the existing Supabase publishable key starting with sb_publishable_ from config.js. Paste just the value without quotes. Never use a service-role key.
   - **TESTROOM_AI_EMAILS** — comma-separated verified login emails permitted to use the solver. Start with just your own email. There is no wildcard. Other users can still read PDFs and supply keys.
2. After submission, open **Add answer key** or **Edit key**. Use **Suggest missing answers** for up to ten missing questions at a time, or **Show / edit answers → Suggest answer & steps with AI** for one question. Confirm only if you have permission to send those question images and notes to OpenAI. The function checks your Supabase login and sends only that question and its clarification to the model. It never sends the student's chosen response or login token to OpenAI. Watch for personal details printed inside a crop.
3. Review suggestions before applying them. AI can make mistakes. AI-assisted marks are labelled provisional. Any conflicting existing key is retained. The supplied server uses gpt-4.1-mini, caps output per request and allows at most 100 authorised question requests per account per UTC day. A failed provider call can count toward that limit. This is not a global monetary cap.
4. To disable paid suggestions, remove the server variables and redeploy. To change Supabase projects, also update the project URL pinned in api/assist.mjs.

[OpenAI API quickstart](https://developers.openai.com/api/docs/quickstart) · [API pricing](https://openai.com/api/pricing/) · [Supabase row-level security](https://supabase.com/docs/guides/database/postgres/row-level-security)

## Compatibility and limits

- Use English PDFs up to 25 MB and 100 pages, 1–150 numbered questions, one or two columns, four-choice single-selection MCQs and integer answers. Use a duration of 1–600 minutes, 1–20 positive marks and 0–20 penalty marks. Split very long or image-heavy papers. Generated media has a 15 MB import limit. The SQL allows up to 40 private cloud papers per user, subject to project quotas. Site storage and bandwidth limits still apply. Manage unused test copies in Supabase carefully, since deleting a paper can prevent review of its attempts.
- Arbitrary layouts cannot be guaranteed. Handwriting, encrypted files, multi-select questions, decimal answers, diagrams crossing columns, repeated numbering, unlabelled solutions, incomplete scans and question-ID-only answer keys may need manual correction or a different source. Imported PDFs use their supplied key. They do not automatically receive the final-key corrections in the nine original papers. Check for dropped items yourself.
- Local reading uses bundled PDF.js 5.6.205, Tesseract.js 7, Tesseract.js Core and English language data. See the bundled licences. The original PDF stays on your device. Cloud storage saves the generated question and solution crops, answers and annotations. Use a personal device because browser caches can survive sign-out.
- Installation checks were run on an offline copy of v2 with the update overlaid. Testing included real Chromium PDF imports, scanned and text fixtures, delayed scoring, original exam regressions, a local PostgreSQL-compatible database for policies, and simulated Supabase and model responses. Live hosting, live billing and your production database still require your own installation and verification.
