# Ascend AP setup guide

This guide has two parts:

1. Put the site online on GitHub Pages.
2. Turn on student accounts and cloud sync with Supabase.

The site is plain HTML, CSS, and JavaScript. There is no build step and no server to run.

---

## 1. Put the site on your GitHub Pages subdomain

Your GitHub Pages address can be one of these:

- `https://YOUR-USERNAME.github.io` — use this for your main GitHub Pages site.
- `https://YOUR-USERNAME.github.io/REPO-NAME/` — use this for a project site in any repository.

All links in the site are relative, so both kinds of address work.

### Steps

1. Create a new repository on GitHub.
   - For `YOUR-USERNAME.github.io`, name the repository exactly `YOUR-USERNAME.github.io`.
   - For `YOUR-USERNAME.github.io/REPO-NAME/`, use any repository name you like.
2. Upload **all files and folders** in this project to the top level of the repository. Keep the folder structure:
   - `index.html`
   - `config.js`
   - `supabase-schema.sql`
   - `SETUP.md`
   - `.nojekyll`
   - `css/`
   - `js/`
   - `data/`
   - `assets/`
3. In the repository, open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and the `/ (root)` folder. Click **Save**.
6. Wait 1 to 3 minutes. GitHub shows the live address on the Pages settings screen.

Do not open `index.html` by double-clicking it. Use a local server or the live GitHub Pages address so that login redirects work.

### Try it on your computer first (optional)

In the project folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

---

## 2. Turn on student accounts and cloud sync

Without this part, the site still works. Each visitor becomes a guest and their progress is saved only in that browser. To let students log in and keep progress on different devices, connect a free Supabase project.

Supabase is a hosted login and database service. The site uses:

- **Supabase Auth** for email and password login.
- **A Postgres table** named `student_state` to store each student's answers, scores, and exam dates.
- **Row Level Security** so a student can read and change only their own row.

### Step A: Create the project

1. Sign up at [supabase.com](https://supabase.com) and create a new project. The free plan is enough for this site.
2. Pick a strong database password and save it somewhere safe. You do not need it in the website code.
3. Wait for the project to finish setting up.

### Step B: Create the table

1. In your Supabase project, open **SQL Editor** and click **New query**.
2. Copy everything from [`supabase-schema.sql`](supabase-schema.sql) and paste it into the editor.
3. Click **Run**. The result should say the query succeeded.

This creates the `student_state` table and the three access rules for it.

### Step C: Add your site addresses to Supabase Auth

1. In Supabase, open **Authentication > URL Configuration**.
2. Set **Site URL** to your live site address, for example:
   - `https://YOUR-USERNAME.github.io/`
   - or `https://YOUR-USERNAME.github.io/REPO-NAME/`
3. Under **Redirect URLs**, add the same address. If you test on your computer, also add `http://localhost:8000`.
4. Click **Save**.

The site uses these addresses for email confirmation links and password reset emails.

### Step D: Paste the two public keys

1. In Supabase, open **Project Settings > API** (some dashboards call this **Project Settings > Data API**).
2. Copy the **Project URL**.
3. Copy the **anon** key. If your dashboard shows a **publishable** key instead, that works too.
4. Open `config.js` in your project and fill in both values:

```js
window.APP_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT.supabase.co",
  supabaseAnonKey: "YOUR-ANON-OR-PUBLISHABLE-KEY"
};
```

5. Save the file and upload the updated `config.js` to GitHub.

Only use the public anon or publishable key here. **Never** put a `service_role` key or a secret key in `config.js`, because every visitor can read files on a public website.

### Step E: Decide how email confirmation works

In Supabase, open **Authentication > Providers > Email**.

- **Email confirmation off:** students can create an account and start right away. This is the easiest choice for a classroom or club.
- **Email confirmation on:** students must click a link in their email before they can log in. Supabase's built-in email service has strict sending limits; for a large group, set up your own email provider or turn confirmation off.

Logged-in students can use **Forgot password?** on the login form. Supabase emails them a reset link that brings them back to your site.

### Step F: Test it

1. Open your live site.
2. Click **Log in**, then choose **Create account**.
3. Create a test account.
4. Answer one practice question and set one exam date.
5. In Supabase, open **Table Editor > student_state**. You should see one row for your test user with the saved progress in the `state` column.
6. Log out, log back in, and confirm the progress is still there.

If sign-in says cloud login is not connected, `config.js` is missing a value or the file was not uploaded.

If you see "Cloud sync failed", check that you ran `supabase-schema.sql` and that the site address is listed in Supabase's Redirect URLs.

---

## What is saved for each student

Only these study details are stored:

- Chosen AP exam dates.
- Which questions were answered, whether the last try was correct, and how many tries.
- Completed practice rounds and practice tests, including answers, score, time, and unit breakdown.

The site does not ask for a name, school, birth date, or payment details. Email is used only for login.

## Changing course content

- **Course names, descriptions, colors, and units:** edit `data/courses.js`.
- **Questions:** edit the files in `data/`. Each question looks like this:

```js
{
  id: "bio-01",
  unit: 1,
  difficulty: "Easy",          // "Easy", "Medium", or "Hard"
  question: "Question text?",
  choices: ["A", "B", "C", "D"],
  answer: 1,                   // zero-based index of the correct choice
  explanation: "Why the answer is correct."
}
```

- Every course should have at least 10 questions for the timed practice test to work well. The current bank has 12 per course, 3 per unit.
- Practice rounds use 6 mixed questions or 3 questions from one unit.
- Practice tests use 10 questions and a 12-minute timer.

## Files in this project

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and script order |
| `css/styles.css` | All page styles, including the dark glow theme |
| `assets/leaves.svg` | Glowing leaves background artwork |
| `assets/favicon.svg` | Browser tab icon |
| `js/core.js` | Shared state, local saving, stats, and helpers |
| `js/views.js` | Home, course library, course pages, exam planner, and practice room |
| `js/views-quiz.js` | Results page and progress dashboard |
| `js/quiz.js` | Practice rounds, timed tests, timer, scoring, and review |
| `js/auth.js` | Supabase login, account modal, and cloud sync |
| `js/app.js` | Routing, header, modals, and page events |
| `js/charts.js` | Progression chart, sparkline, and score ring |
| `data/courses.js` | Course catalog and study units |
| `data/questions-*.js` | Question banks for all 11 courses |
| `config.js` | Your public Supabase project URL and anon key |
| `supabase-schema.sql` | Database table and access rules |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |
