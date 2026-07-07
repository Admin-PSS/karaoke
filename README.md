# KaraoK

A personal karaoke sing-and-practice web app. Browse or search a song catalog, mark songs into an "Up Next" queue, and play them one at a time so you can watch and sing along.

**What this repo actually is:** a demo/example of building a video-catalog app on top of a **publicly shared Google Drive folder**. The app itself doesn't host, store, or serve any video — it only reads a spreadsheet of metadata (singer/song/album name + Google Drive file ID) and plays each file via Google Drive's own `/preview` embed. All video content lives in, and is served entirely by, the Google Drive folder its owner already chose to share publicly. If that folder ever becomes private or is taken down, playback in this app stops working too, since nothing is duplicated or re-hosted here.

## How it works

1. `SongList.xlsx` is a spreadsheet with one row per song: singer, song name, album, and a Google Drive file ID/link.
2. `npm run convert-data` runs `scripts/convert-songlist.mjs`, which reads that spreadsheet and generates `src/data/songs.json` — the data the app actually loads.
3. The React app (`src/App.jsx` and friends) lets you:
   - **Browse**: pick Singer / Song Name / Album, use the letter index to jump to a range, then drill into a name to see its songs.
   - **Search**: free-text search across singer/song/album.
   - **Mark** any song into an "Up Next" queue.
   - **Play / Stop / Skip to next** through the queue, with playback via Google Drive's embedded preview player.

## Getting started

```bash
npm install
npm run dev
```

If you update `SongList.xlsx`, regenerate the data file with:

```bash
npm run convert-data
```
