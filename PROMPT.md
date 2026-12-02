# Master Prompt — Personal Portfolio Website (reusable)

Paste this into Claude (or any AI builder) together with your resume PDF, details PDF and profile photo.

---

**ROLE**
You are a senior front-end engineer and product designer. Build a complete, production-ready personal portfolio website for a fresher / early-career Data Science & BI candidate, in the style of a clean, modern, high-converting Dribbble portfolio (reference: https://dribbble.com/shots/27265890-Personal-Portfolio-Clean-UI-That-Converts).

**GROUND RULES (non-negotiable)**
1. Use ONLY real information from my personal details PDF for all text (summary, skills, education, internship, projects, certifications). The resume PDF is used ONLY as the downloadable file. Never invent companies, numbers, testimonials, links, skills or technologies. If something is missing or unclear, leave it out and list it for me at the end.
2. Use my real profile photo and the real screenshots extracted from my details PDF for each project. No stock photos, no placeholder text, no lorem ipsum.
3. Include my resume as a working "Download resume" button (nav, hero and a dedicated CTA band) plus a "Preview" link.
4. Target roles: Data Scientist and Data Analyst. Lead with projects, metrics and BI dashboards.

**TECH / DEPLOYMENT**
- Static site: `index.html`, `style.css`, `script.js`, `assets/`. No build step, no framework, no backend, no paid service.
- Must work by double-clicking `index.html` and deploy free on Vercel, Netlify or GitHub Pages by drag-and-drop or Git import.
- Include `vercel.json` and a README with step-by-step deploy instructions.

**DESIGN**
- Clean, professional LIGHT theme only (white and soft blue-grey, navy text, one blue accent with a teal secondary), rounded cards, soft shadows. No dark mode, nothing heavy or flashy - it must make a strong first impression on recruiters.
- Typography: Space Grotesk (headings) + Inter (body).
- Fully responsive (mobile-first), accessible (semantic HTML, alt text, focus states, keyboard navigation, reduced-motion support, good contrast).

**SECTIONS (in order)**
1. Sticky nav with active-link highlighting, resume button, mobile menu, scroll-progress bar
2. Hero: headline, one-line value proposition, typing role animation, CTAs (View projects / Download resume / Contact), social icons (GitHub, LinkedIn, Email), profile photo with floating skill cards, "open to opportunities" pill
3. Animated stats strip (only real numbers: projects, live apps, certifications, records analysed)
4. About me + quick facts (location, email, phone, languages)
5. Skills grouped by category (Languages, Data Analysis, Machine Learning, Visualization & BI, Tools, Competencies)
6. Experience timeline (internship with real bullet points)
7. Projects: filterable cards (All / Machine Learning / Analytics & BI / Engineering). Each opens a modal with a screenshot gallery (arrows, thumbnails, keyboard), description, real metrics, key points, tech tags, GitHub and Live Demo buttons
8. Education + Certifications
9. Resume CTA band (download + preview)
10. Contact: copy-email button, phone, LinkedIn, GitHub, and a validated contact form (Formspree-ready, with a mailto fallback so it works with zero setup)
11. Footer with copyright, social links and back-to-top button

**FUNCTIONALITY CHECKLIST**
mobile menu · smooth scroll · scroll-reveal animations · count-up stats · project filter · project modal with gallery · form validation + honeypot spam trap · copy-to-clipboard · back-to-top · SEO meta + Open Graph · inline SVG favicon · lazy-loaded images.

**DELIVERABLES**
The full project folder (zipped), a README with deployment steps, and a short list of facts I should double-check.

---

## Extra features worth adding later
- Custom domain (e.g. `pandiyanm.dev`) and Google Analytics / Vercel Analytics
- Blog or "case study" pages for each project (problem → approach → result)
- Testimonials from your internship mentor or professors (real ones only)
- A short intro video or GitHub contribution graph
- `sitemap.xml`, `robots.txt` and a proper 1200×630 Open Graph image
- Formspree / Web3Forms endpoint so messages land in your inbox
