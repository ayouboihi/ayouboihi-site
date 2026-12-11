# ayouboihi.com — portfolio

Static site (HTML/CSS/JS, no build). German/English, dark/light.

## Edit content
Everything is at the top of `assets/js/main.js`:
- `CONFIG` — e-mail, LinkedIn URL, CV PDF path (empty = button hidden)
- `PROJECTS`, `EXPERIENCE`, `EDUCATION`, `LANGS`, `CERTS`
- Items with `todo: true` show a dashed yellow outline until you fill them in and remove `todo`.

## Publish on GitHub Pages with ayouboihi.com
1. Create a NEW public repo (e.g. `ayouboihi-site`). Do not touch the old `portfolio` repo.
2. Upload all files of this folder (including `CNAME` and `.nojekyll`).
3. Repo → Settings → Pages → Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. At the domain registrar, DNS:
   - 4 × `A` records for `@`: 185.199.108.153 · 185.199.109.153 · 185.199.110.153 · 185.199.111.153
   - `CNAME` record for `www` → `ayouboihi.github.io`
5. Settings → Pages → Custom domain: `ayouboihi.com` → wait for the DNS check → tick **Enforce HTTPS**.

The old site https://ayouboihi.github.io/portfolio/ keeps working unchanged.
