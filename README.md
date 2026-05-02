# Landing Page Lab

A reusable React + Vite workspace for building, previewing, and iterating on landing pages locally before deciding whether to publish them.

## What this repo is for

- One shared codebase for future landing pages and redesign experiments
- Fast local previews on your computer with hot reload
- Optional GitHub + Vercel connection when you want hosted preview URLs

## Local workflow

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

If you want the dev server exposed on your local network too:

```bash
npm run dev:host
```

## Routes

- `/` project home and preview hub
- `/preview/sample` placeholder route we can replace with any real landing page

## Recommended GitHub setup

1. Create a new GitHub repository
2. In this folder, add the remote:

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git add .
git commit -m "Initial landing page lab setup"
git push -u origin main
```

## Recommended hosted preview setup

If you want a shareable web URL in addition to local preview:

1. Import the GitHub repo into Vercel
2. Accept the default Vite build settings
3. Deploy

After that, each push can create an updated preview deployment.

## Next step

Once you confirm the local preview works, we can start building actual landing pages inside `/preview/...` routes and you can review them live in the browser.
