# Den Mthimkhulu portfolio

A one-page portfolio built with Next.js (pages router) and React. It shows my two RuDASA client projects (the member map and the webinar analytics dashboard) plus other university work.

## Folders

- `pages/` the page (`index.js`) plus `_app.js` and `_document.js`
- `components/` one component per section
- `data/content.js` all the text on the site
- `styles/globals.css` the styles
- `public/` the dashboard picture and favicon

## Run it on your computer

You need Node.js 18 or newer.

```bash
npm install
npm run dev     # local dev server on http://localhost:3000
npm run build   # production build
npm run start   # run the production build
```

## Change the content

Edit `data/content.js` and the site updates. To add a screenshot of the member map, put it in `public/`, add an `image` to `mapProject` the way `webinarProject` has one, and render it in `components/MapProject.jsx`. Only use a screenshot that shows no member names.

## Put it on GitHub

```bash
git init
git add .
git commit -m "Add portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Make it live on Vercel

Go to vercel.com, choose "Add New Project", import the GitHub repo and click Deploy. Vercel detects Next.js by itself, so no settings are needed.

## Before you share it

- Check that Stephanie is happy with the quote from her reference letter.
- Do not add member names, phone numbers, passwords or logins from the RuDASA emails or documents.
