# My English Movies

A tiny Nuvio local-scraper repository with four independently toggleable movie
providers: VidFast, VidNest, VixSrc, and DooFlix.

## Install in Nuvio

1. Open Nuvio.
2. Go to **Settings > Local Scrapers**.
3. Add this manifest URL:

   `https://raw.githubusercontent.com/Dawit8722/my-movies/main/manifest.json`

4. Enable the providers you want.

The providers support movies only and expect Nuvio to pass the movie's TMDB
ID.

## Files

- `manifest.json` lists all four scrapers.
- `providers/vidlink.js`, `vidnest.js`, `vixsrc.js`, and `dooflix.js`
  contain the CommonJS providers.

The providers use Nuvio's `fetch` global and do not need a server or account.
