# Kulwant Singh Rathaur: Portfolio

Static personal portfolio (HTML + CSS + JS, no build step), hosted on GitHub Pages at https://kulwantrathaur.github.io

## Publish on GitHub Pages
1. On github.com create a **public** repo named exactly `<your-username>.github.io` (no README).
2. In this folder run:
   ```powershell
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main` / `(root)`.
4. After 1–2 minutes the site is live at `https://<your-username>.github.io`.

## Update
Edit `index.html` / `style.css`, then:
```powershell
git add .
git commit -m "Update portfolio"
git push
```
