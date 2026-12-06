# Jrnl

Say it here. Then let it go.

A private journaling app: write, draw (Apple Pencil, finger or mouse) or speak. Nothing is stored unless you choose to save it.

## Host it on GitHub Pages

1. Sign in at github.com and click **New repository**. Name it `jrnl`, set it to **Public**, and create it.
2. Click **uploading an existing file**, drag in `index.html` and this `README.md`, then **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then **Save**.
4. Wait a minute or two. Your app will be live at `https://YOUR-USERNAME.github.io/jrnl/`.

## How privacy works

- There is no server and no account. The app is one static file.
- Writing, drawing and "Just journal" never send anything anywhere.
- Saved entries are encrypted (AES-GCM) with your passcode and kept only in that browser. A forgotten passcode cannot be recovered.
- Reflections: your entry is sent to Anthropic's API to write a reply. The person pastes their own API key, which is kept in memory only until the tab closes. Jrnl tells them this before it happens.
- Voice uses the browser's built-in speech service, which may send audio to the browser's maker.
- The page blocks all network requests except to `api.anthropic.com`, and uses no fonts, analytics or trackers.

## Change the AI model

Edit `MODEL` at the top of the script in `index.html`.

Jrnl is a space to think. It is not a diagnosis or a substitute for professional care.
