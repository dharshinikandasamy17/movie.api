# Movie Finder

A React app that searches movies with the OMDb API.

## Run locally

1. Get an API key from [OMDb](https://www.omdbapi.com/apikey.aspx).
2. Create `movie-app/.env.local` and add `VITE_OMDB_API_KEY=your_api_key`.
3. From this folder, run `npm install`, then `npm run dev`.

The API key is used by the browser app and is visible to users. For a production
app where the key must remain private, make OMDb requests from a server instead.
