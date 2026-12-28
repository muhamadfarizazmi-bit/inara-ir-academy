# Inara Safiya's Study Hub — IR Academy 💜

A cute, modern, interactive personal school repository built for **Inara Safiya** (turning 8 in 2027) as she begins online school at **IR Academy**.

Designed with a cheerful **pastel-purple & mischievous-cute bunny aesthetic**, playful micro-interactions, and zero build tools required—everything runs cleanly with plain HTML, CSS, and JavaScript.

## What's Inside

- **Home** — Welcome hero banner with Inara's profile, IR Academy badge, today's classes snapshot, pending homework, daily mood check-in, and mascot cheer quotes.
- **Timetable** — Weekly class schedule with day tabs, subject badges, teacher names, break times, and classroom link buttons.
- **Homework** — Interactive checklist with progress bar, subject/status filters, add-new-homework modal, star rewards, and confetti celebration (`localStorage` saved).
- **Quizzes & Exams** — Upcoming/past quiz, test, and exam tracker with expandable study tips **plus** an interactive Practice Mini-Quiz to earn stars!
- **Classmates** — Friendly classmate directory with search, interests, birthdays, and a fun "High-Five" button.
- **Teachers** — Teacher cards with subjects, welcome notes, office hours, copyable email buttons, and class link buttons.
- **Activities** — School events, clubs, show-and-tell, and challenges with category filters and "I'm Joining!" RSVP toggles.
- **My Corner** — Inara's personal space featuring her profile, quick study links shelf, editable sticky notes/goals, and an unlockable sticker collection!

> **Note:** All names, schedules, emails, links, and homework entries currently in the site are **sample placeholder data** so you can customize them whenever you're ready.

## Easy Editing (Change Everything in One File!)

Open [`data.js`](./data.js) in any text editor. All content is neatly organized at the top with plain comments:

1. **`profile`** — Inara's name, birthday year, school name, grade, motto, and favorite things.
2. **`quickLinks`** — Real online classroom URLs (Zoom, Google Classroom, library, etc.).
3. **`timetable`** — School days (`Monday`–`Friday` by default; change to `Sunday`–`Thursday` if your school follows that week!), times, subjects, and teachers.
4. **`homework`** — Starter homework items. (Items added or ticked in the browser are saved in `localStorage`.)
5. **`assessments`** — Quizzes, tests, and exams with topics, dates, status, and scores.
6. **`practiceQuiz`** — Fun questions for the built-in practice quiz.
7. **`classmates`** — Friend cards.
8. **`teachers`** — Teacher cards.
9. **`activities`** — Upcoming and past school activities.
10. **`stickers`** — Reward stickers unlocked as Inara collects stars.

To swap the images, replace the files inside `assets/` while keeping the same filenames:
- `assets/inara-avatar.jpg` — Inara's profile portrait
- `assets/mascot.jpg` — Bunny-hood study buddy mascot
- `assets/study-banner.jpg` — Hero welcome banner

## Run Locally

You can simply double-click `index.html` to open it in any browser, or run a tiny local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish Online (GitHub Pages)

When you're ready to share or host it online for free:

1. Create a new repository on GitHub (e.g. `inara-ir-academy`).
2. Push this local repository:
   ```bash
   git remote add origin https://github.com/<your-username>/inara-ir-academy.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings → Pages**, choose branch `main` and folder `/ (root)`, and click **Save**.

> **Privacy Tip:** Before publishing publicly, replace or remove any real classmate full names, teacher emails, or private meeting links.
