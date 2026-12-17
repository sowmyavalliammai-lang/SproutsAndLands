# Sprouts and Lands — Official Promotional Website

Promotional frontend website for the fictional cozy pixel-art adventure game **Sprouts and Lands** by **Mosslight Studio**.

- **Hosted Website Link:** _[Add your deployed URL here — e.g. GitHub Pages / Netlify / Vercel]_
- **Release Date & Time:** 24 February 2027 at 3:30 PM IST
- **Platforms:** Steam & Epic Games Store
- **Price:** Free (Single Player)

## Tech Stack
- **HTML5** (`index.html`) — Semantic, accessible page structure covering all official sections.
- **CSS3** (`css/styles.css`) — Custom styling built directly from the official `COLOR_PALETTE.png` swatches and provided `Minecraft.ttf` / `DMSerifText` typography, with responsive desktop and mobile layouts.
- **Vanilla JavaScript (ES6+)** (`js/app.js`) — Frontend-only interactivity (no backend or database):
  - Multi-scene Hero switcher & About promo storyboard
  - Interactive Companion Meadow Stage (all 5 companions, Front/Side/Walk pose switching, animated patrol walk, click-to-move, watering & cheer reactions, day/twilight toggle)
  - Interactive Tools/Items field guide & Official UI Kit modal
  - Four-biome Environment showcase with zoom lightbox
  - Four-frame Gameplay Gallery with interactive Lightbox carousel & keyboard controls
  - Persistent `localStorage` Pre-booking system with form validation, unique Reference ID (`SPL-2027-XXXXXX`) generation, confirmation receipt, and Booking ID lookup
  - Live countdown to 24 February 2027, 3:30 PM IST

## Run Locally

Because this is a pure static frontend project (HTML, CSS, JS, and local assets), no build step or dependencies are required.

### Option 1: Using Node (`npx serve`)
```bash
npx serve .
```
Then open the printed local URL (e.g., `http://localhost:3000`) in Google Chrome.

### Option 2: Using Python
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in Google Chrome.

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** with the Live Server extension.
