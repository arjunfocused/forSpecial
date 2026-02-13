# forSpecial - Valentine's Landing Page

A respectful, emotional, mobile-first Valentine's website designed for a long-distance story across India and Pakistan.

## Stack

- HTML
- CSS
- Vanilla JavaScript
- Vite (for local dev/build only)

## Local Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start dev server:
   ```bash
   npm run dev
   ```
3. Build production files:
   ```bash
   npm run build
   ```

## Personalization

1. Replace gallery placeholder images in `assets/memories/` with your own photos.
2. Add your audio file at `assets/music/our-song.mp3` for the music button.
3. Update any text in `index.html` as needed.

## Deploy to GitHub Pages

This project is configured with `base: '/forSpecial/'` and includes deploy scripts.

1. Ensure repo name is exactly `forSpecial`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Deploy:
   ```bash
   npm run deploy
   ```
4. In GitHub repo settings:
   - Go to **Settings > Pages**.
   - Source should be `gh-pages` branch (root).

## Deploy to Netlify

1. Push code to GitHub.
2. In Netlify, import the repository.
3. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.

## Notes

- No autoplay music is used; audio starts only after user interaction.
- Scroll reveal animations and tap-to-reveal notes are implemented in `script.js`.
