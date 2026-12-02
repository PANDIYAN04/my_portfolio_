# Pandiyan M — Portfolio

Static site (HTML + CSS + JS). No build step.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy free on Vercel
**Option A — drag & drop:** go to vercel.com/new, choose "Upload" (or use the Vercel CLI: `npx vercel` inside this folder) and deploy.
**Option B — GitHub:** push this folder to a new GitHub repo → vercel.com/new → Import the repo → Framework preset **Other** → Deploy (no build command, no output directory).

Netlify: drag the folder onto app.netlify.com/drop. GitHub Pages: push to a repo → Settings → Pages → Deploy from branch `main` / root.

## Make the contact form deliver to your inbox
1. Create a free form at https://formspree.io and copy the endpoint (`https://formspree.io/f/xxxxxxx`).
2. Paste it into `FORM_ENDPOINT` at the top of `script.js`.
Without it, the form opens the visitor's email app with the message pre-filled.

## Edit content
- Projects, metrics, links and images: the `PROJECTS` array at the top of `script.js`
- Everything else: `index.html`
- Resume: replace `assets/resume/Pandiyan_M_Resume.pdf` (keep the filename)
- Colours: CSS variables at the top of `style.css`
