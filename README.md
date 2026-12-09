# East New Technology Website

Standalone React + Vite website. The frontend does not require Base44 or a Base44 backend.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

Create a production build with `npm run build`.

## Notes

- The website pages and navigation run locally.
- Any feature that previously depended on a remote service will need a local or third-party replacement.
- Some existing page images are still hosted at their original image URLs; save those image files locally if you want the website to be fully independent of the original hosting service.
