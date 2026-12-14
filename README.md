# Jrnl

An exploratory project: a reflective companion that hears you out. It is not therapy, medical care or mental health care.

Say it here. Then let it go. Write, draw (Apple Pencil, finger or mouse) or speak. Nothing is kept unless you choose to save it.

## Host it on GitHub Pages

1. Create a **public** repository named `jrnl`.
2. Upload these files to the top level of the repo (not inside a folder):
   `index.html`, `privacy.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `README.md`
3. In **Settings → Pages**, choose **Deploy from a branch → main → / (root)** and save.
4. Your app will be live at `https://YOUR-USERNAME.github.io/jrnl/` within a few minutes.

`cloudflare/worker.js` does not go on GitHub Pages. It runs on Cloudflare (see below).

## Turn on the AI features without key prompts

Deploy `cloudflare/worker.js` as a Cloudflare Worker. Add a secret named `ANTHROPIC_API_KEY` and a variable named `ALLOWED_ORIGIN` (`https://YOUR-USERNAME.github.io`). Then paste the Worker's address into `PROXY` near the top of `index.html`. Never put an API key in this repository. Set a monthly spending limit in your Anthropic account.

Until `PROXY` is set, the app asks each person for their own API key (kept in memory only).

## What it does

Typing with formatting, drawing with live handwriting-to-text, voice conversation with spoken replies, optional live suggestions (off by default), reflection lenses, named diaries with their own passwords, recovery questions, list and calendar views, search, per-diary backup and restore, Markdown export, safety check for distress, privacy receipt, dark mode, text size, install to home screen and offline use.

## How privacy works

- No accounts, no analytics, no ads, no tracking, no cookies, no third-party fonts.
- "Just journal" sends nothing anywhere.
- Saved diaries are encrypted (AES-GCM) with each diary's own password and kept only in that browser. Diary names are not encrypted.
- Forgotten password: three recovery questions the person chooses. Answers are easier to guess than a password.
- AI features send the entry, drawing or conversation through your relay to the AI provider. The relay is built not to store or log content.
- Voice uses the browser's own speech service, which may send audio to its maker.

Change the AI model by editing `MODEL` near the top of the script in `index.html`.
