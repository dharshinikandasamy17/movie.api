# Movie Finder

A React app that searches movies with the OMDb API.

## Run locally

1. Get an API key from [OMDb](https://www.omdbapi.com/apikey.aspx).
2. Create `.env.local` in this project folder and add `VITE_OMDB_API_KEY=your_api_key`.
3. From this folder, run `npm install`, then `npm run dev`.

The API key is used by the browser app and is visible to users. For a production
app where the key must remain private, make OMDb requests from a server instead.

## Deploy to GitHub Pages

Pushing to `main` builds and deploys the app using GitHub Actions. In the
repository's **Settings → Pages**, set the source to **GitHub Actions** if it is
not already selected. To enable movie searches on the deployed site, add an
Actions repository secret named `VITE_OMDB_API_KEY` with your OMDb key. Vite
embeds this value in the browser app, so it is visible to site visitors.
