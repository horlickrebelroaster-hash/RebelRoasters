
# Rebel Roasters (Electron + GitHub Actions)

This repo builds a **Windows portable .exe** automatically via GitHub Actions.

## Quick use (cloud build)

1. Create a **new empty GitHub repository** (public or private).
2. Upload all files from this zip to that repo (including `.github/workflows`).
3. Go to **Actions** tab → enable workflows → a build starts automatically.
4. After it finishes, open the latest workflow run → **Artifacts** → download `RebelRoasters-1.3.0-portable.exe`.
5. Run the EXE. Click **Create Customer Account** to test, or sign in as:
   - Admin / `admin123`
   - Worker / `horlick123`

> Note: The hardcoded local accounts are for quick demo. For **online-only Firebase**, edit `config/firebase.json` and flip `"enabled": true` with your project keys, then push to GitHub to rebuild.

## Local run (optional)

```bash
npm install
npm start
```

## Build locally (optional)

```bash
npx electron-builder --win portable --x64
```

Output in `dist/`.

## Firebase (optional)

Populate `config/firebase.json` with your Firebase config to enable cloud sync. The current app runs fully offline-first via `electron-store` for quick testing.

