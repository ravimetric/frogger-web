# Updating Downloadable App Builds

The website (`frogger.in`) does not store app binaries in Git. Download buttons in `src/App.tsx` link directly to **GitHub Releases** on `ravimetric/frogger-web`, using the `"version"` field in `package.json`.

## Expected Release Filenames (Case-Sensitive)

Every release must include all three files with these exact names:

- `Frogger.zip` — macOS app (zipped `Frogger.app`)
- `Frogger-Setup-x64.exe` — Windows 64-bit installer
- `Frogger-Windows-x64.zip` — Windows 64-bit portable archive (contains `Frogger.exe`)

---

## Step 1: Get the 3 Updated Files

1. **Build & zip the Mac app locally** so you have `Frogger.zip`.
2. **Commit & push** your app changes to your **private GitHub app repo**.
3. **Download the 2 Windows files from GitHub Actions:**
   - Open your **private GitHub repo** in the browser and click the **Actions** tab.
   - Select the Windows build workflow (run it manually with **Run workflow** if it didn't trigger automatically).
   - Once the run succeeds (green checkmark), open it, scroll to **Artifacts** at the bottom, and download the artifact zip.
   - Extract the downloaded artifact zip to get `Frogger-Setup-x64.exe` and `Frogger-Windows-x64.zip`.

---

## Step 2: Update the Release on `ravimetric/frogger-web`

Choose either **Option A** (keep the same version number) or **Option B** (bump to a new version number).

### Option A: Silent Update (Keep Current Version, e.g. `v1.2.0`)

Use this for quick fixes without changing the version shown on the website.

1. Go to `https://github.com/ravimetric/frogger-web` and click **Releases** (right sidebar).
2. Find the current release (e.g., `v1.2.0`) and click **Edit** (pencil icon).
3. Click **`×`** next to the old `Frogger.zip`, `Frogger-Setup-x64.exe`, and `Frogger-Windows-x64.zip` to remove them.
4. Drag and drop the **3 new files** into the **"Attach binaries by dropping them here"** area (verify exact filenames).
5. Wait for all uploads to finish, then click **Update release**.

No website code changes or redeploy are needed — the existing download buttons will immediately serve the updated files.

---

### Option B: Publish a New Version (e.g. `1.2.0` → `1.3.0`)

Use this when bumping the version number displayed on the website.

1. **Create the GitHub Release first** (so links don't 404 when the site deploys):
   - Go to `https://github.com/ravimetric/frogger-web` → **Releases** → **Draft a new release**.
   - Set the tag to `v<NEW_VERSION>` (e.g., `v1.3.0` — must start with `v` and match `package.json`).
   - Attach **all 3 files** (`Frogger.zip`, `Frogger-Setup-x64.exe`, `Frogger-Windows-x64.zip`) — even if only one OS changed, re-upload the other OS's files to the new tag.
   - Click **Publish release**.
2. **Update this website repo**:
   - Bump `"version"` in `package.json` (e.g., `"1.3.0"`). `vite.config.ts` injects this automatically into all 3 download URLs, the displayed version label, and `?v=` cache-busting parameters on images.
   - *(Optional)* Replace screenshots in `public/screenshots/` and update feature copy in `src/App.tsx` if the UI changed.
3. **Verify & deploy**:
   - Run `npm run build` to confirm the TypeScript and Vite build succeeds.
   - Commit and push `main` to `origin` (`ravimetric/frogger-web`) to deploy.

---

# Updating Piggy Mac Releases (`/piggy`)

The `/piggy` page links directly to a GitHub Release on `ravimetric/frogger-web` using `"piggyVersion"` in `package.json` (tag format: `piggy-v<PIGGY_VERSION>`, e.g., `piggy-v2.0.0`).

1. Build the self-contained Mac bundle from `/Users/ravinivi/Documents/PiggyApp`:
   ```bash
   ./scripts/build-mac-app.sh
   ```
   This produces `Piggy.zip` and copies it to `/Users/ravinivi/Documents/FroggerReleases/Piggy.zip`.
2. On `https://github.com/ravimetric/frogger-web` → **Releases**, create or edit the release tagged `piggy-v2.0.0` (matching `"piggyVersion"` in `package.json`) and attach `Piggy.zip`.
3. If bumping `piggyVersion`, update `"piggyVersion"` in `package.json`, run `npm run build`, and push `main` to `origin`.
