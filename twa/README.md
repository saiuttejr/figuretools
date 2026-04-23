# Play Store TWA wrapper for figuretools.com

This directory holds the configuration for wrapping the live PWA at https://figuretools.com as a **Trusted Web Activity (TWA)** Android app for Play Store.

It is **not** a separate codebase — Bubblewrap reads the live site's `manifest.json` and produces an `.aab` that opens the PWA fullscreen. App updates ship the moment the website updates.

---

## Prerequisites (install once)

1. **JDK 17** — https://adoptium.net/ (set `JAVA_HOME`)
2. **Android SDK Command-line Tools** — https://developer.android.com/studio#cmdline-tools (set `ANDROID_HOME`, accept licenses via `sdkmanager --licenses`)
3. **Bubblewrap CLI**
   ```powershell
   npm install -g @bubblewrap/cli
   ```

---

## One-time project setup

From repo root:

```powershell
cd twa
bubblewrap init --manifest=https://figuretools.com/manifest.json
```

Answer the prompts roughly as follows (override only what's listed):

| Prompt | Value |
|---|---|
| Application name | `figuretools` |
| Short name | `figuretools` |
| Application ID (package) | `com.figuretools.app` |
| Display mode | `standalone` |
| Status bar color | `#1a56db` |
| Splash screen color | `#ffffff` |
| Icon URL | `https://figuretools.com/icon-512.png` |
| Maskable icon URL | `https://figuretools.com/icon-512-maskable.png` |
| Signing key location | `./android.keystore` |
| Key alias | `figuretools` |

Bubblewrap writes:
- `twa-manifest.json` — version-controlled config
- `android.keystore` — **NEVER commit; add to `.gitignore`**
- A keystore password and key password — store in a password manager

---

## Digital Asset Links (required)

After `bubblewrap init` generates the keystore, get the SHA-256 fingerprint:

```powershell
keytool -list -v -keystore android.keystore -alias figuretools
```

Copy the `SHA256:` line, paste it into [../src/static/.well-known/assetlinks.json](../src/static/.well-known/assetlinks.json), redeploy the site, and verify with:

```
curl https://figuretools.com/.well-known/assetlinks.json
```

Without this file the TWA opens with a Chrome address bar visible (defeats the purpose).

---

## Build the release bundle

```powershell
bubblewrap build
```

Produces:
- `app-release-signed.aab` — upload to Play Console
- `app-release-signed.apk` — for sideload testing

Test on device:
```powershell
adb install app-release-signed.apk
```

---

## Play Console submission checklist

- [ ] **Package name:** `com.figuretools.app`
- [ ] **App category:** Tools (primary), Productivity (secondary)
- [ ] **Content rating:** Everyone (no UGC, no ads, no IAP, no data collection — IARC questionnaire is short)
- [ ] **Privacy policy URL:** https://figuretools.com/privacy/
- [ ] **App icon:** 512×512 PNG (use `src/static/icon-512.png`)
- [ ] **Feature graphic:** 1024×500 PNG — **TODO design task** (not generated)
- [ ] **Phone screenshots:** 2–8, 16:9 ratio — capture from installed PWA on a real device or emulator
- [ ] **Short description (≤80 chars):** "Free Indian calculators — EMI, SIP, tax, GST, BMI. Works offline."
- [ ] **Full description:** rewrite the homepage hero copy; mention offline support and FY 2026-27
- [ ] **Data safety form:** declare "No data collected" (the site uses no analytics/ads/auth — verify this is still true at submission time)
- [ ] **Target audience:** 13+ (or 18+ if you want to skip COPPA questionnaire)
- [ ] **Countries:** India first; expand later
- [ ] **App access:** No login required → check "All functionality is available without restrictions"

---

## Updating the app

For website-only changes: **no rebuild needed.** Users get updates on next launch (TWA renders the live site).

Bump the app version (in `twa-manifest.json` → `appVersion`) and run `bubblewrap update && bubblewrap build` only when:
- Changing app icon, name, or colors
- Changing scope/start_url
- Updating to a new Android target SDK (Play requires this annually)

---

## Out of scope (operational tasks)

- Generating the 1024×500 feature graphic
- Writing store-listing copy beyond the suggested short description
- Capturing screenshots
- Custody and rotation of the signing keystore
- Play Console account setup and the $25 one-time developer fee
